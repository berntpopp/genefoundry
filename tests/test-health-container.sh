#!/usr/bin/env bash

set -euo pipefail

image="${IMAGE_UNDER_TEST:-genefoundry-health:test}"
container=''
tmpdir="$(mktemp -d)"
headers="$tmpdir/headers"
body="$tmpdir/body"
expected_body="$tmpdir/expected-body"

cleanup() {
    if [ -n "$container" ]; then
        docker rm -f "$container" >/dev/null 2>&1 || true
    fi
    rm -rf "$tmpdir"
}
trap cleanup EXIT

if [ -z "${IMAGE_UNDER_TEST:-}" ]; then
    docker build --tag "$image" --file docker/Dockerfile .
fi

# The image-level probe must be exec form. Shell form causes hadolint DL3025 and
# adds a shell whose exit semantics can drift from the probe executable.
expected_healthcheck='["CMD","wget","-qO-","http://127.0.0.1:8080/health"]'
actual_healthcheck="$(
    docker image inspect "$image" --format '{{json .Config.Healthcheck.Test}}'
)"
test "$actual_healthcheck" = "$expected_healthcheck"

container="$(docker run --detach --publish 127.0.0.1::8080 "$image")"
port="$(docker port "$container" 8080/tcp | awk -F: 'NR == 1 { print $NF }')"

docker exec "$container" nginx -t

for _ in $(seq 1 30); do
    if curl --fail --silent --show-error --dump-header "$headers" --output "$body" \
        "http://127.0.0.1:$port/health"; then
        break
    fi
    sleep 1
done

test -s "$headers"
test -s "$body"
printf 'OK\n' > "$expected_body"
cmp --silent "$expected_body" "$body"
test "$(tr -d '\r' < "$body")" = "OK"
test "$(grep -ic '^content-type:' "$headers")" -eq 1
grep -Eiq '^content-type:[[:space:]]*text/plain([;[:space:]]|$)' "$headers"

# A status line proves the request reached the access log. Check both container streams.
marker='site-privacy-test-marker'
for route_status in "/?q=$marker:200" "/missing-$marker/:404" "/.hidden-$marker:403"; do
    path="${route_status%:*}"
    status="${route_status##*:}"
    actual="$(curl --silent --show-error --output /dev/null --write-out '%{http_code}' \
        --dump-header "$headers" --user-agent "$marker" --referer "https://example.test/$marker" \
        "http://127.0.0.1:$port$path")"
    test "$actual" = "$status"
    grep -Eiq '^referrer-policy:[[:space:]]*no-referrer[[:space:]]*$' "$headers"
done
docker logs "$container" > "$tmpdir/container.log" 2>&1
for status in 200 404 403; do
    grep -Fxq "site_status=$status" "$tmpdir/container.log"
done
if grep -Fq "$marker" "$tmpdir/container.log"; then
    echo 'A synthetic request marker reached the container log.' >&2
    exit 1
fi

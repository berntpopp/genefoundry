import type { SourceDetail } from './contracts'

export const SOURCE_DETAILS: SourceDetail[] = [
  {
    namespace: 'pubtator',
    summary:
      'Search biomedical literature and inspect machine-annotated entities and relations from PubTator3.',
    tasks: [
      'Find PubMed literature for a research question',
      'Follow an entity annotation back to the article'
    ],
    aliases: ['PubTator', 'PubMed', 'PMC', 'literature annotation'],
    identifiers: ['PubMed search text', 'PMID', 'PMCID', 'PubTator entity identifiers'],
    dataVersion: null,
    limitations: [
      'An extracted entity or relation is an annotation, not independent confirmation of an experimental finding.',
      'Full-text coverage depends on article access; publication reuse terms still apply.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/pubtator-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/pubtator-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'gnomad',
    summary:
      'Explore population variation, gene constraint and coverage through the listed gnomAD integration.',
    tasks: [
      'Resolve a gene before exploring population variation',
      'Compare a variant in the appropriate dataset and reference assembly',
      'Review coverage and filtering alongside allele counts'
    ],
    aliases: ['Genome Aggregation Database', 'population frequency', 'constraint', 'ExAC'],
    identifiers: [
      'Gene symbol or alias',
      'Ensembl gene identifier',
      'CHROM-POS-REF-ALT with reference assembly',
      'rsID resolved to a canonical variant identifier'
    ],
    dataVersion: null,
    limitations: [
      'Dataset and reference assembly must agree: the integration documents different query schemas for GRCh37 and GRCh38 releases.',
      'A gene lookup does not identify a specific allele. Resolve the complete variant before querying its frequency.',
      'Missing records, low coverage and filtered observations must not be interpreted as proof that a variant is absent from a population.',
      'This page includes no captured frequency response. Record the dataset version returned by your query; the deployed version has not been measured here.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/gnomad-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/gnomad-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'orphanet',
    summary:
      'Resolve rare disease concepts and explore Orphadata nomenclature, classifications and associations.',
    tasks: [
      'Resolve a disease name to an ORPHA code',
      'Review rare disease gene and phenotype associations'
    ],
    aliases: ['Orphanet', 'ORPHA', 'rare disease'],
    identifiers: [
      'Disease label or synonym',
      'ORPHA code',
      'External disease CURIE such as OMIM or MONDO'
    ],
    dataVersion: null,
    limitations: [
      'The integration reads a local index of English Orphadata knowledge files, whose release may differ from the current website.',
      'An association or cross-reference does not establish a diagnosis; retain the original disease concept and mapping context.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/orphanet-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/orphanet-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'clingen',
    summary:
      'Review ClinGen gene–disease validity, dosage, actionability and expert-panel evidence as distinct curation domains.',
    tasks: [
      'Find gene–disease validity curations',
      'Compare the scope of dosage and validity evidence'
    ],
    aliases: ['Clinical Genome Resource', 'gene validity', 'dosage sensitivity'],
    identifiers: ['Gene symbol or alias', 'HGNC identifier', 'MONDO disease identifier'],
    dataVersion: null,
    limitations: [
      'Different evidence domains have different review processes and identifiers. A validity classification is not a variant classification.',
      'The integration combines snapshot-backed domains; inspect source dates and expert-panel records before interpretation.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/clingen-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/clingen-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'hpo',
    summary:
      'Resolve phenotype terminology and explore the Human Phenotype Ontology hierarchy and curated associations.',
    tasks: [
      'Resolve a phenotype label or synonym to an HP identifier',
      'Explore parent and descendant terms',
      'Review disease and gene associations separately from ontology definitions'
    ],
    aliases: ['Human Phenotype Ontology', 'phenotype', 'HPOA'],
    identifiers: [
      'Phenotype label or synonym',
      'HP:NNNNNNN identifier',
      'External ontology CURIE supported by the resolver'
    ],
    dataVersion: null,
    limitations: [
      'HPO terms describe phenotypic abnormalities; a matching term or associated disease does not establish a diagnosis.',
      'The integration reads a pinned local ontology and annotation snapshot. Its loaded release may differ from the latest upstream release.',
      'Cross-ontology mappings have different predicates and may be ambiguous. Preserve the original wording and inspect the resolved term, obsolescence and mapping relationship.',
      'Gene associations may be derived through disease annotations; inspect that provenance rather than treating all edges as direct experimental findings.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/hpo-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/hpo-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'mavedb',
    summary:
      'Find multiplexed variant-effect experiments and inspect scores with their assay and calibration context.',
    tasks: [
      'Find score sets for a gene or experiment',
      'Read a variant score alongside its score-set calibration'
    ],
    aliases: ['MAVE', 'deep mutational scanning', 'functional assay'],
    identifiers: ['Score-set URN', 'Variant URN', 'Score-set URN together with HGVS notation'],
    dataVersion: null,
    limitations: [
      'A raw functional score has no universal pathogenicity threshold; calibration belongs to its score set.',
      'Each score set has its own reuse license, experimental system and measured effect.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/mavedb-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/mavedb-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'uniprot',
    summary:
      'Explore protein function, features and cross-references through the UniProt integration.',
    tasks: [
      'Find proteins with relevant annotations',
      'Inspect protein features and annotation evidence'
    ],
    aliases: ['UniProtKB', 'Swiss-Prot', 'protein function'],
    identifiers: ['UniProt accession', 'Gene symbol with organism context', 'Taxonomy identifier'],
    dataVersion: null,
    limitations: [
      'Distinguish reviewed and unreviewed entries and retain organism and isoform context.',
      'Broad SPARQL joins can be capped or rejected; a limited response is not a complete protein inventory.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/uniprot-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/uniprot-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'mgi',
    summary: 'Explore mouse genes, alleles and phenotypes from Mouse Genome Informatics.',
    tasks: [
      'Find phenotype records for a mouse marker',
      'Resolve human genes to documented mouse orthologs'
    ],
    aliases: ['Mouse Genome Informatics', 'mouse model', 'Mammalian Phenotype'],
    identifiers: [
      'Mouse gene symbol',
      'MGI identifier',
      'Human symbol or HGNC identifier for ortholog resolution'
    ],
    dataVersion: null,
    limitations: [
      'Mouse phenotype evidence is model-specific and is not a direct prediction of a human phenotype.',
      'The local index depends on bulk-report freshness; retain allele and genetic-background context.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/mgi-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/mgi-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'genereviews',
    summary:
      'Find expert-authored GeneReviews chapters and review passages in their chapter context.',
    tasks: [
      'Find a chapter by gene symbol',
      'Read a passage with its section and chapter citation'
    ],
    aliases: ['Gene Reviews', 'NCBI Bookshelf', 'gene disease review'],
    identifiers: [
      'Gene symbol',
      'NCBI Bookshelf NBK accession',
      'Passage identifier returned by the integration'
    ],
    dataVersion: null,
    limitations: [
      'Chapters have individual update dates; a passage does not replace the full review or establish current clinical guidance.',
      'GeneReviews text is copyrighted and has specific attribution and redistribution terms.'
    ],
    terms: [
      {
        label: 'GeneReviews copyright notice and usage disclaimer',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK138602/'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/genereviews-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'mondo',
    summary: 'Resolve disease terminology and inspect Mondo hierarchy and cross-ontology mappings.',
    tasks: [
      'Resolve a disease name to a MONDO concept',
      'Compare disease cross-references and mapping predicates'
    ],
    aliases: ['Mondo Disease Ontology', 'disease mapping', 'MONDO'],
    identifiers: ['Disease label or synonym', 'MONDO identifier', 'External disease CURIE'],
    dataVersion: null,
    limitations: [
      'A cross-reference may not assert exact equivalence; inspect its mapping predicate.',
      'The integration uses a local release index and can include obsolete concepts.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/mondo-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/mondo-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'clinpgx',
    summary:
      'Search curated pharmacogenomics datasets, gene-drug clinical annotations, CPIC and PharmGKB dosing guidelines, and variant-level drug responses.',
    tasks: [
      'Query gene-drug pairs and dosing guidelines (e.g. CYP2D6 and codeine)',
      'Search pharmacogenomic variant assertions and CPIC clinical recommendations',
      'Inspect curated snapshot datasets across drug response phenotypes'
    ],
    aliases: [
      'ClinPGx',
      'CPIC',
      'PharmGKB',
      'PharmCAT',
      'pharmacogenomics',
      'drug response',
      'dosing guidelines'
    ],
    identifiers: [
      'Gene symbol (e.g. CYP2D6, TPMT, DPYD)',
      'Drug name or RxNorm identifier',
      'CPIC guideline identifier',
      'Variant or star allele (e.g. *4, *5)'
    ],
    dataVersion: 'v0.1.0 snapshot (120 curated datasets) / 2026 live API',
    limitations: [
      'Dosing guidelines and clinical recommendations must be interpreted in the context of official CPIC/PharmGKB publications and institutional protocols.',
      'Curated snapshot datasets reflect the indexed release; live API queries supplement but depend on upstream ClinPGx availability.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/clinpgx-link#license'
      },
      {
        label: 'ClinPGx terms and data downloads',
        url: 'https://www.clinpgx.org/downloads'
      }
    ],
    review: {
      reviewedAt: '2026-09-06',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/clinpgx-link#readme'
        },
        {
          label: 'ClinPGx portal',
          url: 'https://www.clinpgx.org/'
        }
      ],
      limitation:
        'Editorial review of integration contracts and published v0.1.0 release; live queries depend on upstream availability.'
    }
  },
  {
    namespace: 'gencc',
    summary:
      'Compare submitted gene–disease validity assertions in the Gene Curation Coalition resource.',
    tasks: [
      'Resolve a gene or disease identifier',
      'Compare assertions from different submitting organizations'
    ],
    aliases: ['Gene Curation Coalition', 'gene disease validity'],
    identifiers: ['Gene symbol', 'HGNC identifier', 'MONDO or OMIM disease identifier'],
    dataVersion: null,
    limitations: [
      'Assertions from different submitters can disagree or use different disease scopes. Preserve the submitter, classification and date.',
      'A gene–disease assertion is not a classification of a particular variant.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/gencc-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/gencc-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'metadome',
    summary:
      'Explore protein tolerance landscapes and domain context for a resolved MetaDome transcript.',
    tasks: [
      'Resolve a gene to an analyzable transcript',
      'Inspect residue tolerance and homologous domain context'
    ],
    aliases: ['MetaDome', 'protein tolerance', 'Pfam'],
    identifiers: ['Gene symbol', 'Versioned Ensembl transcript identifier'],
    dataVersion: null,
    limitations: [
      'Transcript and dataset build determine which residues can be compared. Not every transcript is analyzable.',
      'Homologous-domain aggregates and residue-specific annotations are different evidence; tolerance does not establish pathogenicity.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/metadome-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/metadome-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'stringdb',
    summary: 'Explore STRING protein association networks and their supporting evidence channels.',
    tasks: [
      'Resolve protein identifiers with organism context',
      'Inspect interaction partners and network evidence'
    ],
    aliases: ['STRING', 'protein interaction', 'network'],
    identifiers: [
      'STRING protein identifier',
      'Gene symbol or synonym',
      'UniProt accession with organism context'
    ],
    dataVersion: null,
    limitations: [
      'A STRING association need not be a direct physical interaction; inspect evidence channels and scores.',
      'Network thresholds, species and response limits change the set of reported partners.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/stringdb-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/stringdb-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'gtex',
    summary:
      'Explore tissue-level expression and regulatory associations in open-access GTEx Portal data.',
    tasks: [
      'Compare median expression across tissues',
      'Resolve genes against the selected GTEx dataset'
    ],
    aliases: ['Genotype-Tissue Expression', 'tissue expression', 'eQTL'],
    identifiers: [
      'Gene symbol',
      'Versioned GENCODE/Ensembl gene identifier',
      'GTEx tissue identifier'
    ],
    dataVersion: null,
    limitations: [
      'Median tissue expression is an aggregate and does not describe an individual patient or cell type.',
      'Gene identifiers must match the selected dataset. Protected individual-level data are outside this integration’s documented scope.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/gtex-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/gtex-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'hgnc',
    summary:
      'Resolve approved human gene symbols, aliases and cross-references using HGNC nomenclature.',
    tasks: [
      'Reconcile an older symbol with the approved gene record',
      'Find external identifiers for a human gene'
    ],
    aliases: ['HUGO Gene Nomenclature Committee', 'gene symbol', 'gene naming'],
    identifiers: [
      'Approved gene symbol',
      'Previous or alias symbol',
      'HGNC identifier',
      'Supported external gene identifier'
    ],
    dataVersion: null,
    limitations: [
      'Aliases can be ambiguous and records can be withdrawn. Inspect match type and candidates before choosing a gene.',
      'A nomenclature match identifies a gene; it is not evidence for a disease relationship.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/hgnc-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/hgnc-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'panelapp',
    summary: 'Explore curated gene panels from Genomics England and PanelApp Australia.',
    tasks: [
      'Find a panel by disorder or name',
      'Compare gene membership and evidence confidence across panels'
    ],
    aliases: ['PanelApp UK', 'PanelApp Australia', 'gene panel'],
    identifiers: [
      'Panel name or disorder text',
      'Panel identifier with region',
      'Approved gene symbol'
    ],
    dataVersion: null,
    limitations: [
      'Panel identifiers are region-specific; retain the portal, panel version and sign-off context.',
      'Confidence categories and panel inclusion are curated evidence summaries, not a patient-specific diagnostic conclusion.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/panelapp-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/panelapp-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'autopvs1',
    summary:
      'Inspect AutoPVS1 loss-of-function evidence for sequence variants and copy-number changes.',
    tasks: [
      'Review the documented PVS1 flowchart for a resolved variant',
      'Keep variant coordinates and genome build with the evidence'
    ],
    aliases: ['PVS1', 'loss of function', 'null variant'],
    identifiers: [
      'CHROM-POS-REF-ALT for SNVs/indels',
      'CHROM-START-END-DEL or DUP for CNVs',
      'Explicit hg19 or hg38 genome build'
    ],
    dataVersion: null,
    limitations: [
      'PVS1 is one evidence criterion, not a complete variant classification. Transcript and disease mechanism matter.',
      'The integration documents an HTML-scraping dependency that can change without a versioned API contract.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/autopvs1-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/autopvs1-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'spliceai',
    summary:
      'Inspect predicted splice effects through SpliceAI Lookup, with model and consequence context.',
    tasks: [
      'Resolve a variant before requesting a splicing prediction',
      'Compare documented model outputs with transcript consequences'
    ],
    aliases: ['SpliceAI Lookup', 'Pangolin', 'splicing prediction'],
    identifiers: [
      'CHROM-POS-REF-ALT with genome build',
      'HGVS or rsID resolved to a canonical variant'
    ],
    dataVersion: null,
    limitations: [
      'Predicted splice effects are computational evidence and do not establish an experimentally observed effect.',
      'Models and annotations have separate terms; retain genome build, model context and submitted allele.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/spliceailookup-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/spliceailookup-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'vep',
    summary: 'Annotate sequence variants and inspect transcript consequences through Ensembl VEP.',
    tasks: [
      'Resolve equivalent variant representations',
      'Review consequences across affected transcripts'
    ],
    aliases: ['Variant Effect Predictor', 'Ensembl', 'variant annotation'],
    identifiers: [
      'HGVS notation',
      'rsID',
      'Genomic CHR-POS-REF-ALT',
      'SPDI or VCF representation supported by the recoder'
    ],
    dataVersion: null,
    limitations: [
      'Consequences depend on reference assembly, transcript and annotation release. Preserve these with the variant.',
      'A predicted consequence is not a pathogenicity classification; batch and response limits may omit detail.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/vep-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/vep-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'clinvar',
    summary:
      'Review submitted variant classifications, review status and condition context from ClinVar.',
    tasks: [
      'Resolve a variant to a ClinVar record',
      'Compare classifications, supporting submissions and review status',
      'Preserve variant and condition-specific accessions'
    ],
    aliases: ['NCBI ClinVar', 'clinical significance', 'VCV'],
    identifiers: ['VCV accession', 'VariationID', 'dbSNP rsID', 'HGVS expression', 'AlleleID'],
    dataVersion: null,
    limitations: [
      'ClinVar archives submitted classifications; it does not independently curate or change a classification without a submission.',
      'Conflicting submissions and different condition scopes can coexist. Review the supporting evidence, submitter and date rather than treating an aggregate label as a conclusion.',
      'The integration uses a local weekly-release index. The loaded snapshot and available fields can differ from the current ClinVar web record.',
      'VCV records aggregate by variant, while RCV records aggregate by variant–condition pair. Keep the relevant accession and reference sequence.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/clinvar-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/clinvar-link#readme'
        },
        {
          label: 'What is ClinVar?',
          url: 'https://www.ncbi.nlm.nih.gov/clinvar/intro/'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'litvar',
    summary: 'Find publications associated with genetic variants in NCBI LitVar2.',
    tasks: [
      'Resolve a variant before searching its literature',
      'Follow publication identifiers to the original articles'
    ],
    aliases: ['LitVar', 'LitVar2', 'variant literature'],
    identifiers: ['dbSNP rsID', 'Gene symbol', 'Protein notation supported by autocomplete'],
    dataVersion: null,
    limitations: [
      'A publication mentioning a variant may not provide evidence about that variant’s effect. Read the article and the variant context.',
      'Literature indexing and accessible text are incomplete; no result does not prove that no publication exists.'
    ],
    terms: [
      {
        label: 'Source terms and attribution in integration documentation',
        url: 'https://github.com/berntpopp/litvar-link#license'
      }
    ],
    review: {
      reviewedAt: '2026-09-05',
      sources: [
        {
          label: 'Integration documentation',
          url: 'https://github.com/berntpopp/litvar-link#readme'
        }
      ],
      limitation:
        'Editorial review of source and integration documentation; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'ucsc',
    summary:
      'Inspect what lies in a genomic window on hg38 or hg19 using curated UCSC Genome Browser tracks and bounded reference sequence.',
    tasks: [
      'Resolve a gene or transcript to positions on an explicit assembly',
      'Check a region for repeats, segmental duplications, conservation or ENCODE candidate regulatory elements',
      'Retrieve a short reference sequence window around a site'
    ],
    aliases: [
      'UCSC',
      'Genome Browser',
      'RepeatMasker',
      'segmental duplications',
      'phyloP',
      'ENCODE cCRE',
      'SpliceVarDB',
      'reference sequence'
    ],
    identifiers: [
      'Assembly (hg38 or hg19)',
      'Chromosome with 0-based half-open start and end',
      'Gene symbol or transcript identifier',
      'Track name from the integration allowlist'
    ],
    dataVersion:
      'Live UCSC Genome Browser JSON API, without a local snapshot; each response states the track’s UCSC data time.',
    limitations: [
      'Coordinates are UCSC-native 0-based half-open intervals; the display strings are 1-based. Keep the assembly with every position, because regions are never lifted over.',
      'Windows and record counts are capped. A truncated response returns a partial window, not a complete track listing.',
      'SpliceVarDB and Varaico tracks are marked non-commercial. Each track keeps its provider’s terms; hosting through GeneFoundry grants no redistribution rights.',
      'Requests are rate-limited to respect UCSC usage conditions, and results depend on UCSC availability.'
    ],
    terms: [
      {
        label: 'Track terms, attribution and citation in integration documentation',
        url: 'https://github.com/berntpopp/ucsc-link#data--provenance'
      },
      {
        label: 'UCSC Genome Browser conditions of use',
        url: 'https://genome.ucsc.edu/conditions.html'
      }
    ],
    review: {
      reviewedAt: '2026-11-13',
      sources: [
        {
          label: 'Integration documentation (ucsc-link v0.2.0)',
          url: 'https://github.com/berntpopp/ucsc-link/blob/v0.2.0/README.md'
        },
        {
          label: 'UCSC Genome Browser REST API',
          url: 'https://genome.ucsc.edu/goldenPath/help/api.html'
        }
      ],
      limitation:
        'Editorial review of the released integration documentation; no hosted query through GeneFoundry was verified.'
    }
  },
  {
    namespace: 'strchive',
    summary:
      'Look up curated short-tandem-repeat disease loci in STRchive, with repeat ranges, pathogenic motifs and per-assembly coordinates as the source states them.',
    tasks: [
      'Find a repeat-expansion locus by gene, disease or motif',
      'Review stated normal, intermediate and pathogenic ranges with their citations',
      'Check which stated ranges contain a measured repeat count'
    ],
    aliases: [
      'STR',
      'short tandem repeat',
      'repeat expansion',
      'pathogenic repeat range',
      'repeat motif'
    ],
    identifiers: [
      'Gene symbol',
      'STRchive locus identifier',
      'Mondo, OMIM or Orphanet disease identifier',
      'Repeat motif'
    ],
    dataVersion:
      'STRchive-loci.json at upstream commit e964fa88df3b2189ee478cbd6eaad15bb28e3a0a (2026-10-08), as pinned by strchive-link v0.1.2.',
    limitations: [
      'Ranges are reported exactly as STRchive states them. A range the source does not state is returned as missing rather than inferred.',
      'Comparing a repeat count with stated ranges is descriptive. It is not a genotype call, allele classification or diagnosis.',
      'Coordinates are given separately for hg38, hg19 and T2T and are not converted between assemblies.',
      'The snapshot does not change at runtime; newer STRchive curation requires a new integration release.'
    ],
    terms: [
      {
        label: 'STRchive data licence (CC BY 4.0) and citation in integration documentation',
        url: 'https://github.com/berntpopp/strchive-link#data--provenance'
      },
      {
        label: 'Hiatt et al. 2025, Genome Medicine (STRchive)',
        url: 'https://doi.org/10.1186/s13073-025-01454-4'
      }
    ],
    review: {
      reviewedAt: '2026-11-13',
      sources: [
        {
          label: 'Integration documentation (strchive-link v0.1.2)',
          url: 'https://github.com/berntpopp/strchive-link/blob/v0.1.2/README.md'
        },
        {
          label: 'STRchive source repository',
          url: 'https://github.com/dashnowlab/STRchive'
        }
      ],
      limitation:
        'Editorial review of the released integration documentation and data pin; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'mitomap',
    summary:
      'Look up human mitochondrial DNA variants in MITOMAP, with reported disease associations, MITOMAP status, plasmy reports, GenBank frequency and literature.',
    tasks: [
      'Normalize an mtDNA variant onto the rCRS reference and retrieve its MITOMAP records',
      'Browse reported variants by locus, disease text, status or position window',
      'Follow cited PubMed identifiers back to the original reports'
    ],
    aliases: [
      'mtDNA',
      'mitochondrial DNA',
      'mitochondrial variant',
      'rCRS',
      'heteroplasmy',
      'mitochondrial disease'
    ],
    identifiers: [
      'rCRS (NC_012920.1) variant such as m.3243A>G',
      'MITOMAP legacy notation such as A3243G',
      'Mitochondrial locus such as MT-TL1',
      'Position window on the rCRS'
    ],
    dataVersion:
      'MITOMAP daily dump of 11 November 2026, data release data-mitomap-a6646827e6157779, as pinned by mitomap-link v0.1.1.',
    limitations: [
      'MITOMAP status such as “Cfrm” summarizes published reports; it is not a pathogenicity classification. A ClinGen expert-panel rating, where present, is reported separately.',
      'Plasmy flags describe what was reported in the literature, not the heteroplasmy level of a given sample.',
      'Only rCRS positions are accepted; other references and reference-base mismatches are rejected. Population and heteroplasmy frequencies belong to gnomAD.',
      'The snapshot does not change at runtime; newer MITOMAP curation requires a new data release and integration release.'
    ],
    terms: [
      {
        label: 'MITOMAP data licence (CC BY 3.0) and citation in integration documentation',
        url: 'https://github.com/berntpopp/mitomap-link#data--provenance'
      },
      {
        label: 'MITOMAP terms of use',
        url: 'https://www.mitomap.org/foswiki/bin/view/MITOWIKI/HelpTerms'
      },
      {
        label: 'Lott et al. 2013, Current Protocols in Bioinformatics (MITOMAP)',
        url: 'https://doi.org/10.1002/0471250953.bi0123s44'
      }
    ],
    review: {
      reviewedAt: '2026-11-13',
      sources: [
        {
          label: 'Integration documentation (mitomap-link v0.1.1)',
          url: 'https://github.com/berntpopp/mitomap-link/blob/v0.1.1/README.md'
        },
        {
          label: 'Pinned MITOMAP data release',
          url: 'https://github.com/berntpopp/mitomap-link/releases/tag/data-mitomap-a6646827e6157779'
        }
      ],
      limitation:
        'Editorial review of the released integration documentation and data release; no hosted query or deployed data version was verified.'
    }
  },
  {
    namespace: 'pgscatalog',
    summary:
      'Find published polygenic scores in the PGS Catalog by trait or publication, with development and evaluation ancestry, each score’s licence and its reported performance metrics.',
    tasks: [
      'Resolve a trait name to EFO, MONDO or HP trait identifiers and list the scores developed for it',
      'Review a score’s method, variant count, ancestry distribution, licence and scoring-file links',
      'Compare reported performance metrics such as OR, HR, AUROC or C-index with their sample sets'
    ],
    aliases: [
      'PGS',
      'PRS',
      'polygenic score',
      'polygenic risk score',
      'score performance',
      'scoring file'
    ],
    identifiers: [
      'PGS score identifier such as PGS000001',
      'PGS publication identifier such as PGP000001, or PubMed ID',
      'EFO, MONDO or HP trait identifier',
      'Free-text trait name'
    ],
    dataVersion:
      'Live PGS Catalog REST API, without a local snapshot; each response states its retrieval time.',
    limitations: [
      'An obsolete EFO trait identifier (many moved to MONDO) returns not found rather than an empty result; resolve the trait again.',
      'Each score carries its own author-set licence, some CC BY-NC-ND, passed through verbatim. Check it before reusing a scoring file; scoring files are linked, never copied.',
      'Performance metrics are those reported in the cited publications for their own sample sets; they are not an independent benchmark.',
      'Pages are capped and requests are rate-limited to respect the shared EMBL-EBI service; results depend on PGS Catalog availability.'
    ],
    terms: [
      {
        label: 'Data terms, score licences and citation in integration documentation',
        url: 'https://github.com/berntpopp/pgscatalog-link#data--provenance'
      },
      {
        label: 'EMBL-EBI terms of use',
        url: 'https://www.ebi.ac.uk/about/terms-of-use/'
      },
      {
        label: 'Lambert et al. 2024, Nature Genetics (PGS Catalog)',
        url: 'https://doi.org/10.1038/s41588-024-01937-x'
      }
    ],
    review: {
      reviewedAt: '2026-11-19',
      sources: [
        {
          label: 'Integration documentation (pgscatalog-link v0.3.2)',
          url: 'https://github.com/berntpopp/pgscatalog-link/blob/v0.3.2/README.md'
        },
        {
          label: 'PGS Catalog REST API',
          url: 'https://www.pgscatalog.org/rest/'
        }
      ],
      limitation:
        'Editorial review of the released integration documentation; no hosted query through GeneFoundry was verified.'
    }
  },
  {
    namespace: 'civic',
    summary:
      'Look up curated somatic variant clinical evidence items, molecular profiles and AMP/ASCO/CAP assertions in CIViC.',
    tasks: [
      'Resolve a gene and variant to simple or complex CIViC molecular profiles',
      'Inspect curated evidence items and AMP/ASCO/CAP, oncogenicity and ACMG assertions',
      'Review assembly-labelled variant coordinates, ClinVar IDs and supporting publications'
    ],
    aliases: [
      'CIViC',
      'CIViCdb',
      'somatic variant',
      'cancer actionability',
      'AMP/ASCO/CAP',
      'oncogenicity'
    ],
    identifiers: [
      'Gene symbol and variant name (e.g. BRAF V600E)',
      'CIViC molecular profile, evidence (EID) or assertion (AID) identifier',
      'ClinGen Allele Registry CAID, ClinVar ID or HGVS notation',
      'Disease Ontology (DOID) identifier'
    ],
    dataVersion:
      'Live CIViC GraphQL API without a local snapshot; each response states the latest monthly CIViC release and retrieval time.',
    limitations: [
      'Simple and complex molecular profiles are kept separate; evidence on a combined profile applies only to that combination.',
      'Actionability (AMP/ASCO/CAP), oncogenicity (ClinGen/CGC/VICC) and germline pathogenicity (ACMG/AMP) are distinct axes and are not a clinical actionability report.',
      'An empty search result means no CIViC evidence was found, not that a variant is non-actionable or benign.',
      'Primary CIViC coordinates are often GRCh37; retain the assembly label on every coordinate and HGVS string.'
    ],
    terms: [
      {
        label: 'CIViC data licence (CC0 1.0) and citation in integration documentation',
        url: 'https://github.com/berntpopp/civic-link#data--provenance'
      },
      {
        label: 'Krysiak et al. 2023, Nucleic Acids Research (CIViCdb)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/36373660/'
      }
    ],
    review: {
      reviewedAt: '2026-12-02',
      sources: [
        {
          label: 'Integration documentation (civic-link v0.3.1)',
          url: 'https://github.com/berntpopp/civic-link/blob/v0.3.1/README.md'
        },
        {
          label: 'CIViC knowledgebase',
          url: 'https://civicdb.org/'
        }
      ],
      limitation:
        'Editorial review of the released integration documentation; no hosted query through GeneFoundry was verified.'
    }
  },
  {
    namespace: 'cbioportal',
    summary:
      'Explore per-study somatic gene alteration frequencies with profiled sample denominators from cBioPortal and recurrent Cancer Hotspots v2/3D annotations.',
    tasks: [
      'Check per-study mutation, protein-change and CNA frequencies with profiled sample denominators',
      'Search public cancer genomics studies and OncoTree cancer types with per-study licence and citation metadata',
      'Query whether a gene or protein residue is a recurrent Cancer Hotspots v2 or 3D hotspot'
    ],
    aliases: [
      'cBioPortal',
      'Cancer Hotspots',
      'somatic prevalence',
      'cancer genomics',
      'OncoTree',
      'mutation hotspot'
    ],
    identifiers: [
      'Gene symbol (e.g. KRAS, BRAF, TP53)',
      'Protein change or residue (e.g. G12C, R175H)',
      'cBioPortal study identifier (e.g. luad_tcga_pan_can_atlas_2018)',
      'OncoTree cancer type code (e.g. luad)'
    ],
    dataVersion:
      'Live public cBioPortal API (reporting portal dbVersion per response) plus bundled Cancer Hotspots v2 + 3D snapshot (ODbL 1.0).',
    limitations: [
      'Frequencies are reported per study over samples profiled for that gene and must not be summed across overlapping cohorts.',
      'Prevalence and hotspot status do not establish oncogenicity or clinical actionability in a patient.',
      'Studies with non-commercial or no-derivatives licences are excluded by default and flagged when explicitly requested.',
      'Expression matrices, copy-number segments, clinical tables and sample- or patient-level rows are outside this integration’s scope.'
    ],
    terms: [
      {
        label:
          'Data licences (ODbL 1.0), per-study terms and citations in integration documentation',
        url: 'https://github.com/berntpopp/cbioportal-link#data--provenance'
      },
      {
        label: 'cBioPortal llms.txt usage policy',
        url: 'https://www.cbioportal.org/llms.txt'
      },
      {
        label: 'de Bruijn et al. 2023, Cancer Research (cBioPortal)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37668528/'
      }
    ],
    review: {
      reviewedAt: '2026-12-02',
      sources: [
        {
          label: 'Integration documentation (cbioportal-link v0.4.0)',
          url: 'https://github.com/berntpopp/cbioportal-link/blob/v0.4.0/README.md'
        },
        {
          label: 'cBioPortal for Cancer Genomics',
          url: 'https://www.cbioportal.org/'
        }
      ],
      limitation:
        'Editorial review of the released integration documentation; no hosted query through GeneFoundry was verified.'
    }
  },
  {
    namespace: 'opentargets',
    summary:
      'Explore target tractability, ChEMBL drugs and clinical candidates, disease-to-target rankings and target–disease evidence from the Open Targets Platform.',
    tasks: [
      'Resolve a gene symbol, alias, HGNC ID or Ensembl gene ID to an Open Targets target',
      'Inspect modality tractability buckets and ChEMBL drugs or clinical candidates for a target',
      'Rank targets for a disease or inspect target–disease evidence from reviewed open datasources'
    ],
    aliases: [
      'Open Targets',
      'Open Targets Platform',
      'target tractability',
      'drug candidates',
      'ChEMBL',
      'IntOGen'
    ],
    identifiers: [
      'Gene symbol, alias, HGNC ID or Ensembl gene ID (ENSG)',
      'Disease name or EFO / MONDO identifier (e.g. MONDO_0005105)',
      'Datasource identifier from the integration allowlist'
    ],
    dataVersion:
      'Live Open Targets Platform GraphQL API without a local snapshot; each response states meta.dataVersion and retrieval time.',
    limitations: [
      'Evidence and association scores come only from a reviewed datasource allowlist; restricted or mixed-licence sources such as COSMIC Cancer Gene Census and Europe PMC are excluded and recomputed at weight 0.',
      'A zero-row answer means no Open Targets data were found under the allowlist, not that a target is undruggable or unrelated to disease.',
      'Target coordinates and variant identifiers are GRCh38; clinical trial reports are bounded and not a clinical treatment recommendation.',
      'Requests are rate-limited to respect the shared GraphQL API, and results depend on Open Targets availability.'
    ],
    terms: [
      {
        label:
          'Open Targets data licence (CC0 1.0), ChEMBL terms and citation in integration documentation',
        url: 'https://github.com/berntpopp/opentargets-link#data--provenance'
      },
      {
        label: 'Buniello et al. 2025, Nucleic Acids Research (Open Targets Platform)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39657122/'
      }
    ],
    review: {
      reviewedAt: '2026-12-02',
      sources: [
        {
          label: 'Integration documentation (opentargets-link v0.3.1)',
          url: 'https://github.com/berntpopp/opentargets-link/blob/v0.3.1/README.md'
        },
        {
          label: 'Open Targets Platform',
          url: 'https://platform.opentargets.org/'
        }
      ],
      limitation:
        'Editorial review of the released integration documentation; no hosted query through GeneFoundry was verified.'
    }
  },
  {
    namespace: 'moalmanac',
    summary:
      'Look up regulatory approvals of biomarker-directed cancer therapies across FDA, EMA, Health Canada, Ireland HSE and HPRA from Molecular Oncology Almanac 2.0.',
    tasks: [
      'Search approved biomarker–therapy pairs by gene, biomarker, disease, therapy or regulatory agency',
      'Inspect a specific regulatory indication with its label version date, agency history and fenced label text',
      'Browse the curated biomarker vocabulary and per-agency approval counts'
    ],
    aliases: [
      'MOAlmanac',
      'Molecular Oncology Almanac',
      'FDA oncology approval',
      'EMA oncology approval',
      'biomarker therapy'
    ],
    identifiers: [
      'Gene symbol, HGNC, Ensembl or NCBI Gene ID (e.g. KRAS, ERBB2/HER2)',
      'Biomarker name or type (e.g. BRAF V600E, Gene fusion)',
      'Disease name, NCIt or OncoTree label',
      'Therapy name or regulatory agency (FDA, EMA, HC, HSE, HPRA)'
    ],
    dataVersion:
      'Pinned snapshot of vanallenlab/moalmanac-db release v.2026-11-05 (commit 719ba8a5), as bundled in moalmanac-link v0.4.0.',
    limitations: [
      'Every record states that a regulatory label or reimbursement decision exists; it is not clinical decision support and MOAlmanac is not validated for clinical use.',
      'MOAlmanac is a curated subset that can lag behind regulatory agencies; zero results mean no approval was found in the snapshot, not that a therapy is unapproved.',
      'Scope covers regulatory approval statements predicting sensitivity only; use CIViC for trial, guideline, resistance or prognostic literature evidence.',
      'The snapshot is bundled at build time and preserves known upstream defects verbatim with explicit known_defects annotations.'
    ],
    terms: [
      {
        label: 'MOAlmanac data licence (CC BY 4.0) and citation in integration documentation',
        url: 'https://github.com/berntpopp/moalmanac-link#data--provenance'
      },
      {
        label: 'vanallenlab/moalmanac-db Zenodo release record',
        url: 'https://doi.org/10.5281/zenodo.23986188'
      }
    ],
    review: {
      reviewedAt: '2026-12-02',
      sources: [
        {
          label: 'Integration documentation (moalmanac-link v0.4.0)',
          url: 'https://github.com/berntpopp/moalmanac-link/blob/v0.4.0/README.md'
        },
        {
          label: 'Molecular Oncology Almanac',
          url: 'https://moalmanac.org/'
        }
      ],
      limitation:
        'Editorial review of the released integration documentation and bundled data pin; no hosted query through GeneFoundry was verified.'
    }
  }
]

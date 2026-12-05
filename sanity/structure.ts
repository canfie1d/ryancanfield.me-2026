import type { StructureResolver } from 'sanity/structure'

const newPortfolioTypes = ['clientCaseStudy', 'personalProject', 'role', 'essay'] as const

const portfolioTypes = [
  'project',
  'article',
  'openSourceProject',
  'caseStudy',
] as const

const siteContentTypes = [
  'pageContent',
  'about',
  'demo',
  'recommendation',
  'contactPoint',
  'siteClient',
] as const

const gameTypes = [
  'achievement',
  'inventoryItem',
  'theme',
  'eryndorContent',
  'secretRoute',
] as const

function documentGroup(
  title: string,
  typeNames: readonly string[],
  S: Parameters<StructureResolver>[0],
) {
  return S.listItem()
    .title(title)
    .child(
      S.list()
        .title(title)
        .items(typeNames.map((typeName) => S.documentTypeListItem(typeName))),
    )
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem().title('Profile').child(S.document().schemaType('profile').documentId('profile')),
      documentGroup('Portfolio (2026)', newPortfolioTypes, S),
      documentGroup('Portfolio (old)', portfolioTypes, S),
      documentGroup('Site Content', siteContentTypes, S),
      documentGroup('Game', gameTypes, S),
      S.divider(),
      documentGroup('Configuration', ['siteSettings', 'uiStrings'], S),
    ])

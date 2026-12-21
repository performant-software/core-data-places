# core-data-places

A map-centric website backed by a Core Data project and Typesense index.

## Getting Started

#### Requirements
- Node 24.x
- Netlify CLI
- Core Data Project
- Typesense Index

#### Environment variables

Copy the `.env.example` file to `.env` and enter required variables. For a local development setup, set `TINA_PUBLIC_IS_LOCAL` to "true" and `TINA_LOCAL_CONTENT_PATH` to "../"

#### Configuration

Add a `/public/config.dev.json` file, which will be ignored by Git, to copy local config settings when starting the application. Use the `config.json` table below to configure your project.

To start, run:
```
npm install && npm run dev
```

`npm run dev` runs Astro and a Netlify proxy as separate processes (Netlify spawning Astro breaks under Node 24). Astro runs via `netlify dev:exec`, so a linked Netlify site's environment variables are injected.

## Testing

#### Unit tests

```
npm run vitest
```

#### Accessibility tests

The accessibility tests must be run against an actual site (either host or local). Set the `A11Y_HOST` environment variable in the `.env` file and then run the following.

```
npm run test-a11y
```

The results will be output to `playwright-report/index.html`.

#### RBAC tests

The RBAC test suite will determine whether the cosmetic modifications to the Tina interface are being correctly applied when a non-admin user is logged in. Ensure the chromium browser is installed for the test runner: `npx playwright install chromium`. Then run:

```
npm run test-rbac
```

Notes:
- Expect a run to take a few minutes. The suite starts a fresh local TinaCMS admin each time and astro compiles the content preview routes on demand, which requires map/IIIF libraries.
- Use the Node version in `.node-version` (Netlify serves the Tina API, and its function needs that version).
- To run against a **deployed** admin instead of a local one, set `RBAC_BASE_URL` to that admin URL (e.g. `https://mysite.netlify.app/admin/`); server startup is skipped and the host is tested as-is.
- Importantly, this set of tests does *not* look at the Tina backend controls that block edit/delete actions on unauthorized content. That functionality needs to be tested separately.
- When writing tests, use watch mode — `npm run test-rbac -- --ui` (or `--watch`) — so the server stays warm across re-runs and fixture edits are picked up live, instead of paying the startup cost each time.

#### E2E tests

```
npm run playwright
```

*Includes accessibility tests

## Deploy to Production

#### Create a content repository

On GitHub, create a new content repository. The posts, paths, and pages records you create will be stored here, as well as any i18n, your project configuration, and default user accounts. 

###### Directory Structure

Create a directory structure in the content repository as follows. The actual files are just examples, we'll go over adding required files in the next sections.

```
content
├── branding
│   ├── branding.json
├── i18n
│   ├── en.json
├── pages
│   ├── Home.mdx
├── paths
│   ├── MyPath.mdx
│   ├── AnotherPath.mdx
├── posts
│   ├── FirstPost.mdx
│   ├── SecondPost.mdx
├── settings
│   ├── config.json
├── users
│   ├── index.json
```

###### Branding

Create the following `/content/branding/branding.json` file:

```json
{
  "title": "My Awesome Project",
  "footer": {
    "allow_login": true
  }
}
```

The `title` attribute will be set as the `<title>` element of the HTML page. Setting `footer.allow_login` to true will add Core Data and TinaCMS login buttons to the content footer. Additional branding options can be configured via TinaCMS.

###### Configuration

Copy the `/public/config.json` file into your content repository to `/content/settings/config.json` and adjust the configuration as desired.

| Key                                                                       | Type    | Description                                                                                                                                                                                                                                                         |
|---------------------------------------------------------------------------|---------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| content                                                                   | Object  | TinaCMS content collections configuration                                                                                                                                                                                                                           |
| content.collections                                                       | Array   | Array of content keys to allow for data entry and routing: "posts", "paths"                                                                                                                                                                                         |
| content.localize_pages                                                    | Boolean | If `true` pages content will be pulled from a locale directory (e.g. `/en/My-Awesome-Page.mdx`)                                                                                                                                                                     |
| content.posts_config                                                      | Object  | Configuration for `posts` categories and workflow                                                                                                                                                                                                                   |
| content.posts_config.categories                                           | Array   | List of categories by which `posts` can be filtered                                                                                                                                                                                                                 |
| content.posts_config.drafts                                               | Boolean | If `true` will enable a `publish` toggle on `posts` and only display published content on the front end                                                                                                                                                             |
| content.posts_config.layout                                               | String  | Layout for the posts page. Options are `list` and `grid`.                                                                                                                                                                                                           |
| content.posts_config.sort_by                                              | Object  | Post sorting options                                                                                                                                                                                                                                                |
| content.posts_config.sort_by.name                                         | String  | Field to sort by                                                                                                                                                                                                                                                    |
| content.posts_config.sort_by.direction                                    | String  | `asc` or `desc`                                                                                                                                                                                                                                                     |
| core_data                                                                 | Object  | Core Data configuration                                                                                                                                                                                                                                             |
| core_data.url                                                             | String  | URL of the Core Data application                                                                                                                                                                                                                                    |
| core_data.project_ids                                                     | Array   | Array of Core Data project IDs as strings                                                                                                                                                                                                                           |
| detail_pages                                                              | Object  | Configuration for the detail pages. `<modelname>` can be any of `events`, `instances`, `items`, `organizations`, `people`, `places`, `taxonomies`, or `works`                                                                                                       |
| detail_pages.models.<modelname>.editioncrafter_config                     | Object  | Optional configuration for an EditionCrafter viewer (requires associated FairCopy Cloud project)                                                                                                                                                                    |
| detail_pages.models.<modelname>.editioncrafter_config.faircopy_base_url   | String  | Base for FairCopy Cloud API                                                                                                                                                                                                                                         |
| detail_pages.models.<modelname>.editioncrafter_config.faircopy_project_id | String  | FairCopy Cloud project ID                                                                                                                                                                                                                                           |
| detail_pages.models.<modelname>.editioncrafter_config.transcription_types | Array   | List of objects of the form `{ "key": "<some key>", "label": "<some label>" }` that will be used as the transcription types fed to EditionCrafter.                                                                                                                  |
| detail_pages.models.<modelname>.editioncrafter_config.xml_id_field        | String  | UUID of the user defined field on the model that gives the FairCopy ID (xml:id) of the corresponding document                                                                                                                                                       |
| detail_pages.models.<modelname>.text_viewer_config                        | Object  | Optional configuration for HTML document viewer                                                                                                                                                                                                                     |
| detail_pages.models.<modelname>.text_viewer_config.base_url               | String  | Base URL for HTML source for documents                                                                                                                                                                                                                              |
| detail_pages.models.<modelname>.text_viewer_config.opt_in_field           | String  | Optional UUID of FairData field to use to determine whether to display the viewer                                                                                                                                                                                   |
| detail_pages.models.<modelname>.text_viewer_config.file_path_field        | String  | UUID of FairData field to use for the specific path to the document (appended to `base_url`)                                                                                                                                                                        |
| detail_pages.models.<modelname>.related_manifest                          | Object  | Manifest to render in a IIIF Viewer at the top of the event detail page                                                                                                                                                                                             |
| detail_pages.models.<modelname>.related_manifest.model                    | String  | Model to use for the related manifest                                                                                                                                                                                                                               |
| detail_pages.models.<modelname>.related_manifest.relationship             | String  | ID of the relationship to display in the viewer                                                                                                                                                                                                                     |
| detail_pages.models.<modelname>.resources_field                           | String  | A string of the form `<relationship UUID>.<field UUID>`, where the relationship is with a model of type `item` and the field is a UDF on that `item` model that contains full URLs to resources pages.                                                              |
| detail_pages.relationship_fields.events                                   | Array   | List of fields to display in the related record components for related events                                                                                                                                                                                       |
| detail_pages.relationship_fields.instances                                | Array   | List of fields to display in the related record components for related instances                                                                                                                                                                                    |
| detail_pages.relationship_fields.items                                    | Array   | List of fields to display in the related record components for related items                                                                                                                                                                                        |
| detail_pages.relationship_fields.works                                    | Array   | List of fields to display in the related record components for related works                                                                                                                                                                                        |
| i18n                                                                      | Object  | Astro i18n configuration                                                                                                                                                                                                                                            |
| i18n.default_locale                                                       | String  | The default locale                                                                                                                                                                                                                                                  |
| i18n.locales                                                              | Array   | A list of all available locales                                                                                                                                                                                                                                     |
| gallery                                                                   | String  | Link to the gallery IIIF manifest                                                                                                                                                                                                                                   |
| layers                                                                    | Array   | A list of available map layers                                                                                                                                                                                                                                      |
| layers.name                                                               | String  | The name of the map layer to display in the UI                                                                                                                                                                                                                      |
| layers.layer_type                                                         | String  | Map layer type: "raster", "vector", "geojson" or "georeference"                                                                                                                                                                                                     |
| layers.url                                                                | String  | URL to the map server                                                                                                                                                                                                                                               |
| layers.overlay                                                            | Boolean | If `true`, map layer will be rendered as overlay layer. If `false`, map layer will be rendered as base layer                                                                                                                                                        |
| result_filtering                                                          | Object  | Lists of fields and relationships to exclude per model.                                                                                                                                                                                                             |
| result_filtering.events.exclude                                           | Array   | List of attributes, user defined fields and associations to be excluded from the search detail panel and detail pages. See [Search detail filtering](search-detail-filtering.md)                                                                                    |
| result_filtering.instances.exclude                                        | Array   | List of attributes, user defined fields and associations to be excluded from the search detail panel and detail pages. See [Search detail filtering](search-detail-filtering.md)                                                                                    |                     
| result_filtering.items.exclude                                            | Array   | List of attributes, user defined fields and associations to be excluded from the search detail panel and detail pages. See [Search detail filtering](search-detail-filtering.md)                                                                                    |
| result_filtering.organizations.exclude                                    | Array   | List of attributes, user defined fields and associations to be excluded from the search detail panel and detail pages. See [Search detail filtering](search-detail-filtering.md)                                                                                    |                    
| result_filtering.people.exclude                                           | Array   | List of attributes, user defined fields and associations to be excluded from the search detail panel and detail pages. See [Search detail filtering](search-detail-filtering.md)                                                                                    |                   
| result_filtering.places.exclude                                           | Array   | List of attributes, user defined fields and associations to be excluded from the search detail panel and detail pages. See [Search detail filtering](search-detail-filtering.md)                                                                                    |                  
| result_filtering.works.exclude                                            | Array   | List of attributes, user defined fields and associations to be excluded from the search detail panel and detail pages. See [Search detail filtering](search-detail-filtering.md)                                                                                    |
| search                                                                    | Array   | Search UI configuration                                                                                                                                                                                                                                             |
| search.disable_search_as_you_type                                         | Boolean | If true, will not auto-search on each keystroke in the search bar. Set as true to improve performance on large datasets.                                                                                                                                            |
| search.facets                                                             | Array   | Search facets configuration.                                                                                                                                                                                                                                        |
| search.facets.icon                                                        | String  | Icon to display in the facet header                                                                                                                                                                                                                                 |
| search.facets.name                                                        | String  | Name of the facet field as defined in Typesense                                                                                                                                                                                                                     |
| search.facets.type                                                        | String  | Search facet type: "list", "range", or "select"                                                                                                                                                                                                                     |
| search.geosearch                                                          | Boolean | If `true`, the "filter by map bounds" facet will be available in the map interface. If you are using bounding box search, locations are read from the `coordinates` field next to the `map.geometry` path (e.g. `<uuid>.geometry` filters on `<uuid>.coordinates`). |
| search.map                                                                | Object  | Map configuration                                                                                                                                                                                                                                                   |
| search.map.cluster_radius                                                 | Number  | If provided, map points will be clustered for the given radius (in miles). This option is only valid if the `map.geometry` property contains Lat/Lng coordinates.                                                                                                   |
| search.map.geometry                                                       | String  | Path to the attribute in the Typesense document that contains the GeoJSON data to be displayed on the map                                                                                                                                                           |
| search.map.properties                                                     | String  | Path to the attribute in the Typesense document that contains the properties object for the GeoJSON                                                                                                                                                                 |
| search.map.max_zoom                                                       | Number  | The maximum zoom level to allow when the map view transitions to a set of bounds (a single place, or mulitple places).                                                                                                                                              |
| search.map.zoom_to_place                                                  | Boolean | If `true` or not specified, clicking on an individual place marker or search result will zoom the map to its location (using the max zoom).                                                                                                                         |
| search.name                                                               | String  | The name of the search index configuration.                                                                                                                                                                                                                         |
| search.result_card                                                        | Object  | Search result card configuration                                                                                                                                                                                                                                    |
| search.result_card.title                                                  | String  | Path to the value in the Typesense document that should be used as the card title. This value can contain nested objects (e.g. `<relationship-id>.0.name`).                                                                                                         |
| search.result_card.attributes                                             | Array   | Attributes to display in the search list and table                                                                                                                                                                                                                  |
| search.result_card.attributes.name                                        | String  | Path to the value in the Typesense document that should be used to look up the column value. This value can contain nested objects (e.g. `<relationship-id>.0.name`).                                                                                               |
| search.result_card.attributes.icon                                        | String  | Name of the icon that should displayed next to the value in the search list. If not provided, a bullet point will be used.                                                                                                                                          |
| search.result_card.attributes.parser                                      | String  | Specifies the parser to use to format the value.                                                                                                                                                                                                                    |
| search.result_card.relationships                                          | Array   | Relationships to display on the cards in the list and grid searches                                                                                                                                                                                                 |
| search.result_card.tags                                                   | Array   | Tags to display as pills at the top of each item in the search list                                                                                                                                                                                                 |
| search.result_card.tags.name                                              | String  | Name of the attribute to pull the tag value from                                                                                                                                                                                                                    |
| search.result_card.tags.parser                                            | String  | Specifies the parser to use to format the value.                                                                                                                                                                                                                    |
| search.result_card.tags.primary                                           | Boolean | Whether the tag should be shown in the primary site color                                                                                                                                                                                                           |
| search.result_card.tags.secondary                                         | Boolean | Whether the tag should be shown in the secondary site color                                                                                                                                                                                                         |
| search.route                                                              | String  | The navigation route to use when clicking on a search result card (e.g. "/places", "/organizations", etc)                                                                                                                                                           |
| search.static                                                             | Object  | Static search configuration. If present, the search is served from an ItemsJS index generated from the Core Data records for `search.route` and `search.typesense` is ignored. Requires `STATIC_BUILD=true`                                                         |
| search.static.model_ids                                                   | Array   | UUIDs of the project models whose records are included. Each must belong to a project in `core_data.project_ids` and match the model type indicated by `search.route`                                                                                               |
| search.static.facets                                                      | Object  | Facet configuration                                                                                                                                                                                                                                                 |
| search.static.facets.exclude                                              | Array   | Array of aggregation names to exclude                                                                                                                                                                                                                               |
| search.static.facets.include                                              | Array   | Array of aggregation names to include. Also sets the order the facets display in                                                                                                                                                                                    |
| search.table                                                              | Boolean | If `false`, will suppress the table view for search results                                                                                                                                                                                                         |
| search.timeline                                                           | Object  | Timeline configuration                                                                                                                                                                                                                                              |
| search.timeline.date_range_facet                                          | String  | Path to the date range facet field in the Typesense document that will be used as the basis for the timeline. Required for the timeline to appear.                                                                                                                  |
| search.timeline.default_start                                             | Number  | The default start year for the timeline. If not provided, the timeline will start at the earliest date value in the records.                                                                                                                                        |
| search.timeline.default_end                                               | Number  | The default end year for the timeline. If not provided, the timeline will end at the latest date value in the records.                                                                                                                                              |
| search.timeline.event_path                                                | String  | Path to the event relation in the Typesense document. Required only if Event is not the primary model of this search index configuration.                                                                                                                           |
| search.timeline.default_open                                              | Boolean | Whether to show the timeline on initial page load. Defaults to `false`.                                                                                                                                                                                             |
| search.type                                                               | String  | If `map`, the map search component will be used. If `image`, `list`, or `grid`, the non-map search component will be used with the corresponding layout. Defaults to `map` when not present.                                                                        |
| search.typesense                                                          | Object  | Typesense index connection information. Required unless `search.static` is set                                                                                                                                                                                      |
| search.typesense.host                                                     | String  | Typesense host URL                                                                                                                                                                                                                                                  |
| search.typesense.port                                                     | Number  | Typesense host port                                                                                                                                                                                                                                                 |
| search.typesense.protocol                                                 | String  | Typesense host protocol. Typically "https" or "http"                                                                                                                                                                                                                |
| search.typesense.api_key                                                  | String  | Typesense search API key. **NOTE:** This should be a read-only key.                                                                                                                                                                                                 |
| search.typesense.index_name                                               | String  | Name of the Typesense collection                                                                                                                                                                                                                                    |
| search.typesense.query_by                                                 | String  | Typesense attributes to query when a search is executed                                                                                                                                                                                                             |
| search.typesense.default_sort                                             | String  | Typesense attribute to sort by when no search is entered or as a tiebreaker. Search relevance score will always take priority over this attribute.                                                                                                                  |
| search.typesense.exclude_fields                                           | String  | Fields to exclude from the Typesense search response                                                                                                                                                                                                                |
| search.typesense.facets                                                   | Object  | Facet configuration                                                                                                                                                                                                                                                 |
| search.typesense.facets.exclude                                           | Array   | Array of facet names to exclude                                                                                                                                                                                                                                     |
| search.typesense.facets.include                                           | Array   | Array of facet names to include                                                                                                                                                                                                                                     |
| search.typesense.overrides                                                | Object  | Overrides for the [typesense-instantsearch-adapter](https://github.com/typesense/typesense-instantsearch-adapter).                                                                                                                                                  |

See [Configuration Schema](docs/configuration-schema.md) for more detailed information.

###### Create a new Personal Access Token

In your developer settings, create a new personal access token with access to your newly created repository with read/write permissions to code.

#### Add an IAM user to AWS

If using media uploads, you'll need to create a new IAM user to access the S3 bucket for media storage. All media for TinaCMS content is stored in the `core-data-tina-cms` bucket and access to sub-folders is given to users. Create a new user with the following inline policy:

```
{
 "Version":"2012-10-17",
 "Statement": [
   {
     "Sid": "AllowListingOfFolder",
     "Action": ["s3:ListBucket"],
     "Effect": "Allow",
     "Resource": ["arn:aws:s3:::core-data-tina-cms"],
     "Condition":{"StringLike":{"s3:prefix":["<folder-name>/*"]}}
   },
   {
     "Sid": "AllowAllS3ActionsInFolder",
     "Effect": "Allow",
     "Action": ["s3:*"],
     "Resource": ["arn:aws:s3:::core-data-tina-cms/<folder-name>/*"]
   }
 ]
}
```

Replace `<folder-name>` with the name of the folder in the S3 bucket where the media should be stored. As a naming convention, the name of the folder should be the same as the name of the GitHub repository created above.

After the user is created, use the "Security Credentials" tab to create an access key/secret for the user.

#### Deploy to Netlify

Create a new site on Netlify deployed from the `core-data-places` repository. Set all of the environment variables in .env.example as appropriate. Currently, Core Data Places can only be hosted on Netlify in "server" mode, as the TinaCMS functions are dependent on Netlify functions.

#### Domains

A site can serve its public pages and its TinaCMS admin from separate domains. Set two environment variables on the Netlify site to enable the redirects between them (`netlify/edge-functions/redirect.ts`):

- `PUBLIC_DOMAIN` — the public site's hostname (e.g. `example.org`). This must be a domain Netlify serves without redirecting, which in practice means the site's **primary** custom domain.
- `ADMIN_DOMAIN` — the admin's hostname (e.g. `example.performant.studio`). Clerk requires a custom domain here of the form `*.performant.studio` (see below).

With both set, `/admin` on `PUBLIC_DOMAIN` redirects to `ADMIN_DOMAIN`, and every other (that is, non-admin) path on `ADMIN_DOMAIN` redirects to `PUBLIC_DOMAIN`. The redirects are temporary (302), so a misconfiguration is not cached by browsers.

The redirects are disabled if either variable is unset, if both are the same host, or if either is a `*.netlify.app` name. **Before launch**, while the public domain does not exist yet, leave `PUBLIC_DOMAIN` unset; this way the whole site is served from `ADMIN_DOMAIN`. At launch, add the public domain in Netlify, make it the primary domain, and then set `PUBLIC_DOMAIN`.

#### Single Sign On (Clerk)

As of v1.9.0, deployed sites authenticate the TinaCMS admin via **Clerk SSO**. The previous Keycloak and username/password (`tinacms-authjs`) paths have been removed — a non-local build now fails fast if the Clerk variables are missing. Set three environment variables on the Netlify site:

- `TINA_PUBLIC_CLERK_PUBLIC_KEY` — Clerk publishable key (`pk_live_…`)
- `TINA_PUBLIC_CLERK_ORG_ID` — the Clerk organization whose members may edit this site
- `CLERK_SECRET` — Clerk secret key (`sk_live_…`); used by the `tina` Netlify function for token verification and RBAC (mark it secret)

Editor access is membership in the org named by `TINA_PUBLIC_CLERK_ORG_ID`: role `org:admin` grants full access, `org:member` is restricted (per-collection rules are enforced in `netlify/functions/tina.ts`). Because Clerk's frontend API rejects bare `*.netlify.app` origins, the admin must be served from a domain the Clerk app trusts (typically a `*.performant.studio` custom domain).

For local development, set `TINA_PUBLIC_IS_LOCAL=true` to use the local auth provider instead — no Clerk required.

#### Static Build

Core Data Places can be built in "static" mode, which will remove the dependency on an existing Core Data project. See [static deploy](docs/static-deploy.md) documentation.

## Upgrading

For more information on upgrading your existing Core Data Places site to a newer version, see the [update notes](docs/upgrade-notes.md) section.

## Typesense Fields

To find all of the available fields in the Typesense schema, a `GET` request can be made to the Typesense API:

```
GET ${TYPESENSE_HOST}/collections/:collection
```

An `x-typesense-api-key` header will need to be added to the request.

## Core Data Fields and Relationships

To find the UUID values for Core Data user-defined fields and relationships, the "Identifier" column can be added to the respective lists within the Core Data application under Project Settings > Configure.
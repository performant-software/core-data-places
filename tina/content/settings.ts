import { Collection, TinaField } from '@tinacms/schema-tools';
import TinaMapLayerDefaultSwitch from '../components/TinaMapLayerDefaultSwitch';
import TinaMapLayerOverlaySwitch from '../components/TinaMapLayerOverlaySwitch';
import TinaMapLayerURLField from '../components/TinaMapLayerURLField';
import RebuildSiteButton from '../components/RebuildSiteButton';
import { postMetadata } from './posts';
import _ from 'underscore';
import { commonCollectionFields } from './common';
import { logEditHistory } from '../utils/content';

const editioncrafterConfigFields: TinaField<false>[] = [{
  name: 'xml_id_field',
  label: 'XML ID field identifier',
  type: 'string'
}, {
  name: 'faircopy_base_url',
  label: 'FairCopy base URL',
  type: 'string'
}, {
  name: 'faircopy_project_id',
  label: 'FairCopy project ID',
  type: 'string'
}, {
  name: 'transcription_types',
  label: 'Transcription Types',
  type: 'object',
  list: true,
  fields: [{
    name: 'key',
    label: 'XML ID of text resource',
    type: 'string'
  }, {
    name: 'label',
    label: 'Label',
    type: 'string'
  }]
}];

const textViewerConfigFields: TinaField<false>[] = [{
  name: 'base_url',
  label: 'Base URL',
  type: 'string'
}, {
  name: 'opt_in_field',
  label: 'Opt-in field',
  description: 'A boolean FairData user-defined field whose value should be used to determine whether to display the text viewer.',
  type: 'string'
}, {
  name: 'file_path_field',
  label: 'File Path Field',
  type: 'string'
}];

const sortOptions = _.map(postMetadata, (field) => ({
  label: field.label,
  value: field.name
}));

const attributeParserOptions = [{
  label: 'fuzzyDate',
  value: 'fuzzyDate'
}];

const Settings: Collection = {
  name: 'settings',
  label: 'Settings',
  path: 'content/settings',
  format: 'json',
  fields: [{
    name: 'content',
    label: 'Content',
    type: 'object',
    fields: [{
      name: 'collections',
      label: 'Collections',
      type: 'string',
      list: true
    }, {
      name: 'localize_pages',
      label: 'Localize Pages',
      type: 'boolean'
    }, {
      name: 'posts_config',
      label: 'Posts configuration',
      type: 'object',
      fields: [{
        name: 'categories',
        label: 'Categories',
        type: 'string',
        list: true
      }, {
        name: 'drafts',
        label: 'Use Draft Workflow?',
        type: 'boolean'
      }, {
        name: 'sort_by',
        label: 'Post display order',
        type: 'object',
        fields: [{
          name: 'name',
          label: 'Field to sort by',
          type: 'string',
          options: sortOptions
        }, {
          name: 'direction',
          label: 'Sort direction (ascending or descending)',
          type: 'string',
          options: [{
            label: 'Ascending',
            value: 'asc'
          }, {
            label: 'Descending',
            value: 'desc'
          }]
        }]
      }, {
        name: 'layout',
        label: 'Layout',
        type: 'string',
        options: [{
          label: 'List',
          value: 'list'
        }, {
          label: 'Grid',
          value: 'grid'
        }]
      }]
    }, {
      name: 'paths_config',
      label: 'Paths configuration',
      type: 'object',
      fields: [{
        name: 'categories',
        label: 'Categories',
        type: 'string',
        list: true
      }, {
        name: 'drafts',
        label: 'Use Draft Workflow?',
        type: 'boolean'
      }, {
        name: 'sort_by',
        label: 'Path display order',
        type: 'object',
        fields: [{
          name: 'name',
          label: 'Field to sort by',
          type: 'string',
          options: sortOptions
        }, {
          name: 'direction',
          label: 'Sort direction (ascending or descending)',
          type: 'string',
          options: [{
            label: 'Ascending',
            value: 'asc'
          }, {
            label: 'Descending',
            value: 'desc'
          }]
        }]
      }, {
        name: 'layout',
        label: 'Layout',
        type: 'string',
        options: [{
          label: 'List',
          value: 'list'
        }, {
          label: 'Grid',
          value: 'grid'
        }]
      }]
    }]
  }, {
    name: 'core_data',
    label: 'Core Data',
    type: 'object',
    fields: [{
      name: 'url',
      label: 'URL',
      type: 'string'
    }, {
      name: 'project_ids',
      label: 'Project IDs',
      type: 'string',
      list: true
    }]
  }, {
    name: 'detail_pages',
    label: 'Detail Pages',
    type: 'object',
    fields: [{
      name: 'models',
      label: 'Models',
      type: 'object',
      fields: [{
        name: 'events',
        label: 'Events',
        type: 'object',
        fields: [{
          name: 'related_manifest',
          label: 'Related Manifest',
          type: 'object',
          fields: [{
            name: 'model',
            label: 'Model',
            type: 'string'
          }, {
            name: 'relationship',
            label: 'Relationship',
            type: 'string'
          }]
        }, {
          name: 'resources_field',
          label: 'Resources Field',
          description: 'Should be of the form `<relationship uuid>.<field uuid>` and point to a field in an Items model whose values are full URLs.',
          type: 'string'
        }, {
          name: 'editioncrafter_config',
          label: 'EditionCrafter config',
          type: 'object',
          fields: editioncrafterConfigFields
        }, {
          name: 'text_viewer_config',
          label: 'HTML Text Viewer Config',
          type: 'object',
          fields: textViewerConfigFields
        }]
      }, {
        name: 'instances',
        label: 'Instances',
        type: 'object',
        fields: [{
          name: 'related_manifest',
          label: 'Related Manifest',
          type: 'object',
          fields: [{
            name: 'model',
            label: 'Model',
            type: 'string'
          }, {
            name: 'relationship',
            label: 'Relationship',
            type: 'string'
          }]
        }, {
          name: 'resources_field',
          label: 'Resources Field',
          description: 'Should be of the form `<relationship uuid>.<field uuid>` and point to a field in an Items model whose values are full URLs.',
          type: 'string'
        }, {
          name: 'editioncrafter_config',
          label: 'EditionCrafter config',
          type: 'object',
          fields: editioncrafterConfigFields
        }, {
          name: 'text_viewer_config',
          label: 'HTML Text Viewer Config',
          type: 'object',
          fields: textViewerConfigFields
        }]
      }, {
        name: 'items',
        label: 'Items',
        type: 'object',
        fields: [{
          name: 'related_manifest',
          label: 'Related Manifest',
          type: 'object',
          fields: [{
            name: 'model',
            label: 'Model',
            type: 'string'
          }, {
            name: 'relationship',
            label: 'Relationship',
            type: 'string'
          }]
        }, {
          name: 'resources_field',
          label: 'Resources Field',
          description: 'Should be of the form `<relationship uuid>.<field uuid>` and point to a field in an Items model whose values are full URLs.',
          type: 'string'
        }, {
          name: 'editioncrafter_config',
          label: 'EditionCrafter config',
          type: 'object',
          fields: editioncrafterConfigFields
        }, {
          name: 'text_viewer_config',
          label: 'HTML Text Viewer Config',
          type: 'object',
          fields: textViewerConfigFields
        }]
      }, {
        name: 'organizations',
        label: 'Organizations',
        type: 'object',
        fields: [{
          name: 'related_manifest',
          label: 'Related Manifest',
          type: 'object',
          fields: [{
            name: 'model',
            label: 'Model',
            type: 'string'
          }, {
            name: 'relationship',
            label: 'Relationship',
            type: 'string'
          }]
        }, {
          name: 'resources_field',
          label: 'Resources Field',
          description: 'Should be of the form `<relationship uuid>.<field uuid>` and point to a field in an Items model whose values are full URLs.',
          type: 'string'
        }, {
          name: 'editioncrafter_config',
          label: 'EditionCrafter config',
          type: 'object',
          fields: editioncrafterConfigFields
        }, {
          name: 'text_viewer_config',
          label: 'HTML Text Viewer Config',
          type: 'object',
          fields: textViewerConfigFields
        }]
      }, {
        name: 'people',
        label: 'People',
        type: 'object',
        fields: [{
          name: 'related_manifest',
          label: 'Related Manifest',
          type: 'object',
          fields: [{
            name: 'model',
            label: 'Model',
            type: 'string'
          }, {
            name: 'relationship',
            label: 'Relationship',
            type: 'string'
          }]
        }, {
          name: 'resources_field',
          label: 'Resources Field',
          description: 'Should be of the form `<relationship uuid>.<field uuid>` and point to a field in an Items model whose values are full URLs.',
          type: 'string'
        }, {
          name: 'editioncrafter_config',
          label: 'EditionCrafter config',
          type: 'object',
          fields: editioncrafterConfigFields
        }, {
          name: 'text_viewer_config',
          label: 'HTML Text Viewer Config',
          type: 'object',
          fields: textViewerConfigFields
        }]
      }, {
        name: 'places',
        label: 'Places',
        type: 'object',
        fields: [{
          name: 'related_manifest',
          label: 'Related Manifest',
          type: 'object',
          fields: [{
            name: 'model',
            label: 'Model',
            type: 'string'
          }, {
            name: 'relationship',
            label: 'Relationship',
            type: 'string'
          }]
        }, {
          name: 'resources_field',
          label: 'Resources Field',
          description: 'Should be of the form `<relationship uuid>.<field uuid>` and point to a field in an Items model whose values are full URLs.',
          type: 'string'
        }, {
          name: 'editioncrafter_config',
          label: 'EditionCrafter config',
          type: 'object',
          fields: editioncrafterConfigFields
        }, {
          name: 'text_viewer_config',
          label: 'HTML Text Viewer Config',
          type: 'object',
          fields: textViewerConfigFields
        }]
      }, {
        name: 'taxonomies',
        label: 'Taxonomies',
        type: 'object',
        fields: [{
          name: 'related_manifest',
          label: 'Related Manifest',
          type: 'object',
          fields: [{
            name: 'model',
            label: 'Model',
            type: 'string'
          }, {
            name: 'relationship',
            label: 'Relationship',
            type: 'string'
          }]
        }, {
          name: 'resources_field',
          label: 'Resources Field',
          description: 'Should be of the form `<relationship uuid>.<field uuid>` and point to a field in an Items model whose values are full URLs.',
          type: 'string'
        }, {
          name: 'editioncrafter_config',
          label: 'EditionCrafter config',
          type: 'object',
          fields: editioncrafterConfigFields
        }, {
          name: 'text_viewer_config',
          label: 'HTML Text Viewer Config',
          type: 'object',
          fields: textViewerConfigFields
        }]
      }, {
        name: 'works',
        label: 'Works',
        type: 'object',
        fields: [{
          name: 'related_manifest',
          label: 'Related Manifest',
          type: 'object',
          fields: [{
            name: 'model',
            label: 'Model',
            type: 'string'
          }, {
            name: 'relationship',
            label: 'Relationship',
            type: 'string'
          }]
        }, {
          name: 'resources_field',
          label: 'Resources Field',
          description: 'Should be of the form `<relationship uuid>.<field uuid>` and point to a field in an Items model whose values are full URLs.',
          type: 'string'
        }, {
          name: 'editioncrafter_config',
          label: 'EditionCrafter config',
          type: 'object',
          fields: editioncrafterConfigFields
        }, {
          name: 'text_viewer_config',
          label: 'HTML Text Viewer Config',
          type: 'object',
          fields: textViewerConfigFields
        }]
      }]
    }, {
      name: 'relationship_fields',
      label: 'Relationship Fields',
      type: 'object',
      fields: [{
        name: 'events',
        label: 'Events',
        type: 'string',
        list: true
      }, {
        name: 'instances',
        label: 'Instances',
        type: 'string',
        list: true
      }, {
        name: 'items',
        label: 'Items',
        type: 'string',
        list: true
      }, {
        name: 'works',
        label: 'Works',
        type: 'string',
        list: true
      }]
    }]
  },
  {
    name: 'i18n',
    label: 'Internationalization',
    type: 'object',
    fields: [{
      name: 'default_locale',
      label: 'Default locale',
      type: 'string'
    }, {
      name: 'locales',
      label: 'Locales',
      type: 'string',
      list: true
    }]
  }, {
    name: 'gallery',
    label: 'Gallery',
    type: 'string'
  }, {
    name: 'layers',
    label: 'Layers',
    type: 'object',
    list: true,
    ui: {
      itemProps: (layer) => ({ label: layer.name })
    },
    fields: [{
      name: 'name',
      label: 'Name',
      type: 'string'
    }, {
      name: 'layer_type',
      label: 'Layer type',
      type: 'string',
      options: [{
        label: 'Vector',
        value: 'vector'
      }, {
        label: 'Raster',
        value: 'raster'
      }, {
        label: 'GeoJSON',
        value: 'geojson'
      }, {
        label: 'Georeference',
        value: 'georeference'
      }]
    }, {
      name: 'url',
      label: 'URL',
      type: 'string',
      ui: {
        component: TinaMapLayerURLField,
      },
    }, {
      name: 'static',
      label: 'Static build',
      description: 'Only for sites published as static files.',
      type: 'object',
      fields: [{
        name: 'url',
        label: 'Self-hosted URL',
        description: 'Where to load this layer from instead of the URL above. Leave blank to keep using the URL above.',
        type: 'string'
      }, {
        name: 'maxzoom',
        label: 'Maximum zoom',
        description: 'For static copies made by the maps script. Higher shows more detail but makes larger files.',
        type: 'number'
      }, {
        name: 'bbox',
        label: 'Area',
        description: 'For static copies made by the maps script: west, south, east and north, in degrees. Leave blank to use the area around the places.',
        type: 'number',
        list: true
      }]
    }, {
      name: 'overlay',
      label: 'Overlay',
      type: 'boolean',
      ui: {
        component: TinaMapLayerOverlaySwitch,
      },
    }, {
      name: 'default',
      label: 'Visible by default',
      type: 'boolean',
      ui: {
        component: TinaMapLayerDefaultSwitch,
      },
    }]
  }, {
    name: 'result_filtering',
    label: 'Result Filtering',
    type: 'object',
    fields: [{
      name: 'events',
      label: 'Events',
      type: 'object',
      fields: [{
        name: 'exclude',
        label: 'Exclude',
        type: 'string',
        list: true,
      }]
    }, {
      name: 'instances',
      label: 'Instances',
      type: 'object',
      fields: [{
        name: 'exclude',
        label: 'Exclude',
        type: 'string',
        list: true,
      }]
    }, {
      name: 'items',
      label: 'Items',
      type: 'object',
      fields: [{
        name: 'exclude',
        label: 'Exclude',
        type: 'string',
        list: true,
      }]
    }, {
      name: 'organizations',
      label: 'Organizations',
      type: 'object',
      fields: [{
        name: 'exclude',
        label: 'Exclude',
        type: 'string',
        list: true,
      }]
    }, {
      name: 'people',
      label: 'People',
      type: 'object',
      fields: [{
        name: 'exclude',
        label: 'Exclude',
        type: 'string',
        list: true,
      }]
    }, {
      name: 'places',
      label: 'Places',
      type: 'object',
      fields: [{
        name: 'exclude',
        label: 'Exclude',
        type: 'string',
        list: true,
      }]
    }, {
      name: 'works',
      label: 'Works',
      type: 'object',
      fields: [{
        name: 'exclude',
        label: 'Exclude',
        type: 'string',
        list: true,
      }]
    }]
  }, {
    name: 'search',
    label: 'Search',
    type: 'object',
    list: true,
    ui: {
      itemProps: (search) => {
        return { label: search?.name }
      }
    },
    fields: [{
      name: 'name',
      label: 'Name',
      type: 'string',
      required: true
    }, {
      name: 'route',
      label: 'Route',
      type: 'string',
      required: true
    }, {
      name: 'type',
      label: 'Type',
      type: 'string',
      options: [{
        label: 'Map',
        value: 'map'
      }, {
        label: 'List',
        value: 'list'
      }, {
        label: 'Grid',
        value: 'grid'
      }, {
        label: 'Image',
        value: 'image'
      }]
    }, {
      name: 'geosearch',
      label: 'Geo-search',
      type: 'boolean'
    }, {
      name: 'facets',
      label: 'Facets',
      type: 'object',
      list: true,
      ui: {
        itemProps: (item) => {
          return { label: item?.name }
        }
      },
      fields: [{
        name: 'name',
        label: 'Name',
        type: 'string',
        required: true
      }, {
        name: 'icon',
        label: 'Icon',
        type: 'string'
      }, {
        name: 'type',
        label: 'Type',
        type: 'string',
        options: [{
          value: 'list',
          label: 'List',
        }, {
          value: 'select',
          label: 'Select',
        }, {
          value: 'range',
          label: 'Range'
        }]
      }]
    }, {
      name: 'map',
      label: 'Map',
      type: 'object',
      fields: [{
        name: 'cluster_radius',
        label: 'Cluster Radius',
        type: 'number'
      }, {
        name: 'geometry',
        label: 'Geometry',
        type: 'string'
      }, {
        name: 'properties',
        label: 'Properties',
        type: 'string'
      }, {
        name: 'max_zoom',
        label: 'Max zoom',
        type: 'number'
      }, {
        name: 'zoom_to_place',
        label: 'Zoom to place',
        type: 'boolean'
      }]
    }, {
      name: 'result_card',
      label: 'Result card',
      type: 'object',
      fields: [{
        name: 'title',
        label: 'Title',
        type: 'string',
        required: true
      }, {
        name: 'attributes',
        label: 'Attributes',
        type: 'object',
        list: true,
        ui: {
          itemProps: (item) => {
            return { label: item?.name }
          }
        },
        fields: [{
          name: 'name',
          label: 'Name',
          type: 'string',
          required: true
        }, {
          name: 'icon',
          label: 'Icon',
          type: 'string'
        }, {
          name: 'parser',
          label: 'Parser to use for formatting',
          type: 'string',
          options: attributeParserOptions
        }]
      }, {
        name: 'relationships',
        label: 'Relationships',
        type: 'string',
        list: true
      }, {
        name: 'tags',
        label: 'Tags',
        type: 'object',
        list: true,
        fields: [{
          name: 'name',
          label: 'Name',
          type: 'string'
        }, {
          name: 'primary',
          label: 'Primary',
          type: 'boolean'
        }, {
          name: 'secondary',
          label: 'Secondary',
          type: 'boolean'
        }, {
          name: 'parser',
          label: 'Parser to use for formatting',
          type: 'string',
          options: attributeParserOptions
        }]
      }]
    }, {
      name: 'table',
      label: 'Table results view?',
      type: 'boolean'
    }, {
      name: 'disable_search_as_you_type',
      label: 'Disable Search-As-You-Type',
      type: 'boolean'
    }, {
      name: 'timeline',
      label: 'Timeline',
      type: 'object',
      fields: [{
        name: 'date_range_facet',
        label: 'Date range facet',
        type: 'string'
      }, {
        name: 'event_path',
        label: 'Event path',
        type: 'string'
      }, {
        name: 'default_start',
        label: 'Default start year',
        type: 'number'
      }, {
        name: 'default_end',
        label: 'Default end year',
        type: 'number'
      }, {
        name: 'default_open',
        label: 'Show by default',
        type: 'boolean'
      }]
    }, {
      name: 'static',
      label: 'Static search',
      description: 'Serve this search from an index generated at build time from the FairData records instead of Typesense. Requires a static build.',
      type: 'object',
      fields: [{
        name: 'model_ids',
        label: 'Model IDs',
        description: 'UUIDs of the project models to include. Each must belong to one of the projects in Core Data > Project IDs.',
        type: 'string',
        list: true
      }, {
        name: 'facets',
        label: 'Facets',
        type: 'object',
        fields: [{
          name: 'exclude',
          label: 'Exclude',
          type: 'string',
          list: true
        }, {
          name: 'include',
          label: 'Include',
          type: 'string',
          list: true
        }]
      }]
    }, {
      name: 'typesense',
      label: 'Typesense',
      type: 'object',
      fields: [{
        name: 'host',
        label: 'Host',
        type: 'string'
      }, {
        name: 'port',
        label: 'Port',
        type: 'number'
      }, {
        name: 'protocol',
        label: 'Protocol',
        type: 'string'
      }, {
        name: 'api_key',
        label: 'API key',
        type: 'string'
      }, {
        name: 'index_name',
        label: 'Index name',
        type: 'string'
      }, {
        name: 'query_by',
        label: 'Query by',
        type: 'string'
      }, {
        name: 'default_sort',
        label: 'Default sort',
        type: 'string'
      }, {
        name: 'exclude_fields',
        label: 'Exclude fields',
        description: 'Comma separated list of fields to exclude from the search payload.',
        type: 'string',
      }, {
        name: 'facets',
        label: 'Facets',
        type: 'object',
        fields: [{
          name: 'exclude',
          label: 'Exclude',
          type: 'string',
          list: true
        }, {
          name: 'include',
          label: 'Include',
          type: 'string',
          list: true
        }]
      }, {
        name: 'overrides',
        label: 'Overrides',
        type: 'object',
        fields: [{
          name: 'geoLocationField',
          label: 'Geo-location field',
          type: 'string'
        }, {
          name: 'additionalSearchParameters',
          label: 'Additional Search Parameters',
          type: 'object',
          fields: [{
            name: 'filter_by',
            label: 'Filter By',
            type: 'string'
          }, {
            name: 'preset',
            label: 'Preset',
            type: 'boolean',
          }]
        }]
      }]
    }]
  }, {
    name: 'rebuild_site',
    label: 'Rebuild site',
    type: 'boolean',
    ui: {
      component: RebuildSiteButton
    }
  }, ...commonCollectionFields],
  ui: {
    allowedActions: {
      create: false,
      delete: false
    },
    beforeSubmit: async (arg: { values, form, cms }) => {
      return await logEditHistory(arg, "settings");
    }
  }
};

export default Settings;
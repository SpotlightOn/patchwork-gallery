// Build entry for the core/gallery "Grid Lanes" variation: registers the
// variation and its inspector controls and bundles the grid-lanes CSS.
// The editor canvas renders the lanes layout through the polyfill, loaded
// into the canvas iframe.
import './style.css';
import './editor.css';
import registerGalleryVariation from './grid-lanes';
import registerGalleryEditorSettings from '../../editor-settings';

registerGalleryVariation();
registerGalleryEditorSettings();

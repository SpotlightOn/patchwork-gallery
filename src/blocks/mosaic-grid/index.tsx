// Build entry for the core/gallery "Mosaic Grid" variation: registers the
// variation, its inspector controls and bundles the shared mosaic CSS.
import './style.css';
import './editor.css';
import registerGalleryVariation from './mosaic-gallery';
import registerGalleryEditorSettings from '../../editor-settings';

registerGalleryVariation();
registerGalleryEditorSettings();

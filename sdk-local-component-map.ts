// Statically load all "local" components that aren't yet in the npm package

// import sdkMediaCoComponentMap from './src/app/_samples/mediaco/sdk-mediaco-component-map';
import { DixlMediaCoIbanComponent } from './src/app/_components/custom-sdk/field/dixl-media-co-iban/dixl-media-co-iban.component';
import { DixlMediaCoOcktoRedirectComponent } from './src/app/_components/custom-sdk/field/dixl-media-co-ockto-redirect/dixl-media-co-ockto-redirect.component';
/* import end - DO NOT REMOVE */

// localSdkComponentMap is the JSON object where we'll store the components that are
// found locally. If not found here, we'll look in the Pega-provided component map

const localSdkComponentMap = {
  // ...sdkMediaCoComponentMap,
  DIXL_MediaCo_IBAN: DixlMediaCoIbanComponent,
  DIXL_MediaCo_OcktoRedirect: DixlMediaCoOcktoRedirectComponent
  /* map end - DO NOT REMOVE */
};

export default localSdkComponentMap;

import { createApp } from '@backstage/frontend-defaults';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import {
  createFrontendModule,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';
import { Navigate } from 'react-router-dom';
import { navModule } from './modules/nav';
import { openchoreoCardsModule } from './modules/openchoreo-cards/index.tsx';
import { openchoreoEntityPageModule } from './modules/openchoreo-entity-page/index.tsx';
import { giteaSignInModule } from './modules/giteaSignIn.tsx';

const catalogRouteModule = createFrontendModule({
  pluginId: 'catalog',
  extensions: [
    PageBlueprint.make({
      name: 'catalog-root-redirect',
      params: {
        path: '/',
        loader: async () => <Navigate to="/catalog" replace />,
      },
    }),
  ],
});

export default createApp({
  features: [
    catalogPlugin,
    catalogRouteModule,
    navModule,
    openchoreoCardsModule,
    openchoreoEntityPageModule,
    giteaSignInModule,
  ],
});

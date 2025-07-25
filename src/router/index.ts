import clientRoutes from './modules/client';
import clueRoutes from './modules/clue';
import commonRoutes from './modules/common';
import homeRoutes from './modules/home';
import informationRoutes from './modules/information';
import userRoutes from './modules/user';

const routes = [...homeRoutes, ...userRoutes, ...clientRoutes, ...commonRoutes, ...clueRoutes, ...informationRoutes];

export default routes;

import { createTRPCRouter } from "./create-context";
import hiRoute from "./routes/example/hi/route";
import registerRoute from "./routes/auth/register/route";
import loginRoute from "./routes/auth/login/route";
import meRoute from "./routes/auth/me/route";
import createIncidentRoute from "./routes/incidents/create/route";
import listIncidentsRoute from "./routes/incidents/list/route";
import emergencyAlertRoute from "./routes/emergency/alert/route";
import listSafezonesRoute from "./routes/safezones/list/route";
import listResourcesRoute from "./routes/resources/list/route";
import googleAuthRoute from "./routes/auth/google/route";

export const appRouter = createTRPCRouter({
  example: createTRPCRouter({
    hi: hiRoute,
  }),
  auth: createTRPCRouter({
    register: registerRoute,
    login: loginRoute,
    me: meRoute,
    google: googleAuthRoute,
  }),
  incidents: createTRPCRouter({
    create: createIncidentRoute,
    list: listIncidentsRoute,
  }),
  emergency: createTRPCRouter({
    alert: emergencyAlertRoute,
  }),
  safezones: createTRPCRouter({
    list: listSafezonesRoute,
  }),
  resources: createTRPCRouter({
    list: listResourcesRoute,
  }),
});

export type AppRouter = typeof appRouter;
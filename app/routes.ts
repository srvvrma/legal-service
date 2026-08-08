import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("lawyers", "routes/lawyers.tsx"),
  route("lawyers/:id", "routes/lawyer-detail.tsx"),
  route("firms", "routes/firms.tsx"),
  route("firms/:id", "routes/firm-detail.tsx"),
  route("practice-areas", "routes/practice-areas.tsx"),
  route("practice-areas/:id", "routes/practice-area-detail.tsx"),
  route("saved", "routes/saved.tsx"),
  route("join", "routes/join.tsx"),
] satisfies RouteConfig;

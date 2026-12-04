# SARA VIA (testnet branch) -> static site served by nginx. No secrets, no server code in the final image.
# Run from the root of a clean clone of the Sara-via repo (testnet branch), with these two files copied in:
#   Dockerfile and nginx.conf
FROM node:20-alpine AS build
WORKDIR /src
COPY package.json package-lock.json ./
# package-lock.json is out of sync with package.json on the testnet branch, so use install (not ci)
RUN npm install --no-audit --no-fund
COPY index.html app.js style.css ./
COPY assets ./assets
COPY public ./public
RUN node node_modules/vite/bin/vite.js build

FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/dist /usr/share/nginx/html
EXPOSE 8080

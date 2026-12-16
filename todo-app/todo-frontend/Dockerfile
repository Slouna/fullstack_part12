FROM node:24 AS init-stage

WORKDIR /usr/src/app

COPY . .

RUN npm ci

FROM init-stage AS test-stage

RUN npm run test

FROM test-stage AS build-stage

ENV VITE_BACKEND_URL='http://localhost:3000/'



RUN npm run build

FROM nginx:1.29-alpine

# COPY the directory dist from the build-stage to /usr/share/nginx/html
# The target location here was found from the Docker hub page
COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
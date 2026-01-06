FROM node:latest
LABEL description="Code Pod Space Dockerfile for build Docsify."
RUN npm config set registry https://registry.npmmirror.com
COPY ./ /docs
WORKDIR /docs
RUN npm add -D vitepress@next
RUN npx vitepress build
EXPOSE 3000/tcp
ENTRYPOINT ["npx", "vitepress", "preview", "--port", "3000"]

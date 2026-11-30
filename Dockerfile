FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY app/ /usr/share/nginx/html/
COPY kubernetes/ /usr/share/nginx/html/manifests/
EXPOSE 8080

FROM nginxinc/nginx-unprivileged:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY client/ /usr/share/nginx/html/
EXPOSE 8080

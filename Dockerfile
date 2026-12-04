FROM nginx:stable-alpine

COPY deploy/wechat-cloud/nginx.conf /etc/nginx/conf.d/default.conf
COPY site/ /usr/share/nginx/html/

RUN cd /usr/share/nginx/html && gzip -k -9 app.bundle.js *.css data/*.json

# Some source files have owner-only permissions on macOS. Nginx workers must
# be able to read them after the cloud builder copies them into the image.
RUN chmod -R a+rX /usr/share/nginx/html && nginx -t

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]

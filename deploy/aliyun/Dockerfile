# Pinned, previously exercised Nginx runtime; CI uploads cannot replace this recipe.
FROM nginx:stable-alpine@sha256:63af5ae7da604e7c2a0caac235efaf6a51b77e26b36a08384cab373fa7c6054b
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY site/ /usr/share/nginx/html/
RUN chmod -R a+rX /usr/share/nginx/html && nginx -t
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=3s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]

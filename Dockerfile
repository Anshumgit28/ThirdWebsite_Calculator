FROM nginx:alpine

LABEL org.opencontainers.image.source="https://github.com/Anshumgit28/ThirdWebsite_Calculator"

WORKDIR /usr/share/nginx/html

COPY index.html .
COPY style.css .
COPY script.js .
COPY calculator.js .

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

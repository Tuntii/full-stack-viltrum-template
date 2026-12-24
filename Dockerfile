# The demo as one container, on any OS with Docker (Viltrum serves on Linux only;
# this is the way to run it from Windows or macOS):
#
#   docker run --rm -p 8080:8080 ghcr.io/tuntii/full-stack-viltrum-template
#
# then open http://localhost:8080 and sign in as admin@example.com / changethis.
# Build it yourself with `docker build -t viltrum-demo .`.

FROM debian:bookworm-slim AS build
ARG V_VERSION=0.5.2
ARG VILTRUM_REF=v2.12.0
RUN apt-get update \
	&& apt-get install -y --no-install-recommends ca-certificates curl unzip git gcc libc6-dev \
	&& rm -rf /var/lib/apt/lists/*
RUN curl -fsSL -o /tmp/v.zip "https://github.com/vlang/v/releases/download/${V_VERSION}/v_linux.zip" \
	&& unzip -q /tmp/v.zip -d /opt && rm /tmp/v.zip \
	&& /opt/v/v -version
RUN git clone -q --depth 1 --branch "${VILTRUM_REF}" https://github.com/Tuntii/viltrum.git /root/.vmodules/viltrum
WORKDIR /src
COPY . .
RUN /opt/v/v test . && /opt/v/v -prod -o /out/server .

FROM debian:bookworm-slim
# links the GHCR package to this repository, so the workflow token may push to it
LABEL org.opencontainers.image.source=https://github.com/Tuntii/full-stack-viltrum-template
WORKDIR /app
COPY --from=build /out/server /app/server
COPY static /app/static
ENV VILTRUM_ADDR=0.0.0.0:8080
EXPOSE 8080
USER nobody
CMD ["/app/server"]

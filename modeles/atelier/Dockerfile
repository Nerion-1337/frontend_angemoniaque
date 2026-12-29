# Blender complet en ligne de commande (la roue Python `bpy` n'a pas la compression Draco).
FROM debian:trixie-slim
ARG V=5.2.4
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl xz-utils libx11-6 libxi6 libxxf86vm1 libxfixes3 libxrender1 libgl1 libegl1 libsm6 libice6 libxkbcommon0 libgomp1 libxext6 \
 && mkdir /blender && curl -fsSL https://download.blender.org/release/Blender${V%.*}/blender-$V-linux-x64.tar.xz | tar xJ -C /blender --strip-components=1 && rm -rf /var/lib/apt/lists/*
ENTRYPOINT ["/blender/blender", "-b", "--factory-startup", "--python-use-system-env", "--python-exit-code", "1", "-P"]

// Serve media separately so the game code can start before the media downloads.
export default ["a921d9a4a9e82450e55c7ff8.png","3d7ae07686cab7cee0c1b669.png","c307e71339dd24c4b7948a2d.png","256d063f331032ba2cb381fc.png"].map(file => new URL("./runtime-media/"+file, import.meta.url).href);

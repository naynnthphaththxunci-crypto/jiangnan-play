// Serve media separately so the game code can start before the media downloads.
export default ["ba52668ff8e0cd235933f87a.png","002ae55bb8d5bb58b7eab105.png","773fedb500a68e289e53325f.png"].map(file => new URL("./runtime-media/"+file, import.meta.url).href);

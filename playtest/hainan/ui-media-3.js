// Serve media separately so the game code can start before the media downloads.
export default ["5b96329b54b75e1c3215342b.png","1cf5484cd485b0552627e839.png","0daa1563e9353da5945070bd.png"].map(file => new URL("./runtime-media/"+file, import.meta.url).href);

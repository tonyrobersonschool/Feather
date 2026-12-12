(function(){
  var configUrl;
  if(typeof document!=='undefined'&&document.currentScript)configUrl=document.currentScript.src;
  else configUrl=new URL('../uv/uv.config.js',self.location.href).href;
  var base=new URL('../',configUrl).pathname;
  self.__uv$config={
    prefix:base+'service/',
    encodeUrl:Ultraviolet.codec.xor.encode,
    decodeUrl:Ultraviolet.codec.xor.decode,
    handler:base+'uv/uv.handler.js',
    client:base+'uv/uv.client.js',
    bundle:base+'uv/uv.bundle.js',
    config:base+'uv/uv.config.js',
    sw:base+'uv/uv.sw.js'
  };
})();

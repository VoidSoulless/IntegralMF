const PROXY_CONFIG = {
  '/api': {
    target: 'http://127.0.0.1:8080',
    secure: false,
    changeOrigin: true,
    configure: (proxy) => {
      proxy.on('proxyRes', (proxyRes) => {
        delete proxyRes.headers['connection'];
      });
    },
  },
  '/auth': {
    target: 'http://127.0.0.1:8080',
    secure: false,
    changeOrigin: true,
    configure: (proxy) => {
      proxy.on('proxyRes', (proxyRes) => {
        delete proxyRes.headers['connection'];
      });
    },
  },
};

module.exports = PROXY_CONFIG;

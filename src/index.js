const _ = require('lodash');
const axios = require('axios');
const minimist = require('minimist');

const args = minimist(process.argv.slice(2));

const render = _.template(args.template || 'Hello <%= name %>');

console.log(render({ name: args.name || 'world' }));

if (args.url) {
  axios.get(args.url).then(response => console.log(response.status));
}

if (args.dev) {
  require('vite').createServer({ server: { host: true } }).then(server => server.listen());
}

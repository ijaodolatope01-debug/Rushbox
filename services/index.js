const services = async (services_, gp) => {
  if (!gp.utils.validateService(["identity", "aimail"], services_)) return;

  let { identity, aimail, sockets } = services_;

  return {
    identity: {
      api_version: "v3",
      uri: identity.uri,
      local: identity.local,
      url: identity.url,
      profile_key: identity.profile_key,
      api_key: identity.api_key,
    },
    aimail: {
      api_version: "v3",
      uri: aimail.uri,
      local: aimail.local,
      url: aimail.url,
      profile_key: aimail.profile_key,
      api_key: aimail.api_key,
    },
    sockets: {
      api_version: "v1",
      uri: sockets.uri,
      local: sockets.local,
      url: sockets.url,
      profile_key: sockets.profile_key,
      api_key: sockets.api_key,
    },
  };
};

export default services;

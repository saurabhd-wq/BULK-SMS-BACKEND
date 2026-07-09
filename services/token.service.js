let accessToken = "";

let refreshToken = "";

const setTokens = (

    access,

    refresh

) => {

    accessToken = access;

    refreshToken = refresh;

};

const getAccessToken = () => accessToken;

const getRefreshToken = () => refreshToken;

module.exports = {

    setTokens,

    getAccessToken,

    getRefreshToken

};
const {

    getInstallUrl,

    exchangeCodeForToken

} = require("../services/auth.service");

const {

    setTokens

} = require("../services/token.service");

const install = async (

    req,

    res

) => {

    return res.redirect(

        getInstallUrl()

    );

};

const callback = async (

    req,

    res

) => {

    try {

        const {

            code

        } = req.query;

        const token =

            await exchangeCodeForToken(

                code

            );

        setTokens(

            token.access_token,

            token.refresh_token

        );

        

        // return res.json({

        //     success: true,

        //     hubId: token.hub_id

        // });
        return res.redirect(
            "https://bulk-sms-backend-elxp.onrender.com"
        );

    }

    catch (error) {

        console.error(

            error.response?.data ||

            error.message

        );

        return res.status(500).json({

            success: false,

            message:

                error.response?.data ||

                error.message

        });

    }

};

module.exports = {

    install,

    callback

};
import userModal from "../model/user.js";
import auth from "../common/auth.js";

const signup = async (req, res) => {
    console.log("📩 Signup request body:", req.body);  // add this

  try {
    const { firstName, lastName, mail, mobile, password, role } = req.body;

    let user = await userModal.findOne({ mail });
    if (!user) {
      req.body.password = await auth.hashPassword(password);

      let newUser = await userModal.create(req.body);

      const { password: _, _id, ...safeUser } = newUser.toObject();

      console.log('safe:', safeUser);
      res.status(201).send({
        message: "User Created Successfully",
        users: safeUser,
      });
    } else {
      res.status(400).send({
        message: `User with email ${mail} already exist`,
      });
    }
  } catch (error) {
    res.status(500).send({
      message: error.message || "Internal Server Error",
      error,
    });
  }
};



const login = async (req, res) => {
  try {
    let user = await userModal.findOne({ mail: req.body.mail });
    console.log(user)
    if (user) {
      if (await auth.confirmPassword(req.body.password, user.password)) {
        console.log('true')
        let payload = {
          _id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          mail: user.mail,
          role: user.role,
          createdAt: user.createdAt,
        };
        console.log('mail:', payload)
        const token = await auth.createToken(payload);
        res.status(200).send({
          message: "Logged In Successfully",
          token,
          role: user.role,
          name: `${user.firstName}${user.lastName}`,
          mail:user.mail,
        });
      }
    } else {
      res.status(400).send({
        message: "User Not Found",
      });
    }
  } catch (error) {
    res.status(500).send({
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getData = async(req, res) => {
  try {
    let user = await userModal.find();
     if (user) {
      res.status(200).send({
        message: "Data Fetched Successfully",
        user,
      });
    } else {
      res.status(400).send({
        message: "No User Available",
      });
    }
  } catch (error) {
    res.status(500).send({
      message:error.message || 'Internal Server Error', 
      error
    })
  }
}

export default {
  signup,
  login,
  getData
};

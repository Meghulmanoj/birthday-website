import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Letter() {
  return (
    <div className="page letter-page">

      <motion.div
        className="letter"
        initial={{ opacity: 0, scale: 0.8, rotateX: -90 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 1 }}
      >

        <div className="seal">❤️</div>

        <h1 className="letter-title">
          Dear arshi,
        </h1>

        <div className="letter-content">

          <p>
            Happy Birthday ❤️
          </p>

          <p>
            I don't know where to start because there are so many things
            I want to say to you.
          </p>

          <p>
            Vayas ello koodi koodi pokan thodangii ,Kyna ninte bday k ank onum cheyyan pateela . 
            So enere i thought i ll do something that i could do . So i thought as a developer i can do this . 
          </p>

          <p>
            Ith oru velya sambavm onum ella ennalum it’s for you. 
          </p>

          <p>
            And its been one year . Ik that lot of things had happened in this past year but still here i am 😂.
          </p>

          <p>
             still remember that Arshi who’s a naadan 10 std girl, but now you’re very pretty, 🎀🫰🏻 hehe 😂, atrakkonnu illa ennalu oppikka,
              but when we start talking and chatting I don’t know how many days we will talk, but it’s been some years we’re talking, sharing things, kona adikkal etc etc.. 😂. In between we fought over something, we didn’t talked for several days, may be some months, 
              but i need you to stay with me and keep me same, actually innod talk cheyyathe aa days ente lifele ettavu Shitt adche days aann,
              but at present we’re together as we are before, some small gaps are still there, but i need to fill that too…
          </p>

          <p>
           so Happy Birthday Dear♥️🎀, and i know you’re trying hard for you better future and you will get all of your goals achieved. 🙌🏻
          </p>

          <h2 className="signature">
            With ,<br />
            me❤️
          </h2>

        </div>

      </motion.div>

      <Link to="/video">
        <button className="next-btn">
          Watch Something Special 🎥
        </button>
      </Link>

    </div>
  );
}
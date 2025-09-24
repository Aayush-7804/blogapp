import React from "react";
import classes from "./Hero.module.css";
import Image from "next/image";

function Hero() {
  return (
    <section className={classes.hero}>
      <div className={classes.image}>
        <Image
          src="/images/site/max.png"
          alt="user image"
          width={640}
          height={640}
        />
      </div>
      <h1>Hello</h1>
      <p>dodo</p>
    </section>
  );
}

export default Hero;

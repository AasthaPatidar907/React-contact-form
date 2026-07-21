import styles from "./about.module.css";
import { Link } from "react-router-dom";

const About = () => {
  return (
   <div> <nav className={`${styles.navigation} container`}>
          <div className="logo">
            <img src="images\Frame 2 2.png" alt="do some coding logo" />
          </div>
    
          <ul>
            <li><Link className={styles.link}
             to='/'>Home</Link></li>
          <li><Link 
  className={styles.link}
  to="">About</Link>
</li>
            <li>
  <Link 
  className={styles.link}
  to="/contact">Contact</Link>
</li>
      </ul>

      <Link 
  className={styles.button}
  to="/login">Login</Link>
</nav>

 <div className={styles.container}>
      <h1>About Our Website</h1>

      <p>
        Welcome to our Web Technology project. This website has been developed
        using React to demonstrate modern frontend web development concepts.
      </p>

      <p>
        The project focuses on creating a clean, responsive, and user-friendly
        interface. It includes multiple pages connected using React Router,
        making navigation smooth without reloading the page.
      </p>

      <p>
        This project showcases our understanding of React components, CSS
        Modules, routing, and responsive web design while providing a simple
        and interactive user experience.
      </p>
    </div>
    </div>
  );
};

export default About
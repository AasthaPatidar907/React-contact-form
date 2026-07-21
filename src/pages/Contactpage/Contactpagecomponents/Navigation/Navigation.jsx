import {Link} from 'react-router-dom';
import styles from "./Navigation.module.css";

const Navigation = () => {
  return (
    
    <nav className={`${styles.navigation} container`}>
              <div className="logo">
                <img src="images\Frame 2 2.png" alt="do some coding logo" />
              </div>
        
              <ul>
                <li><Link className={styles.link}
                 to='/'>Home</Link></li>
              <li><Link 
      className={styles.link}
      to="/about">About</Link>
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

  );
};

export default Navigation;
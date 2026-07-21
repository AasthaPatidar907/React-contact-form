import {Link} from 'react-router-dom';
import styles from './homepage.module.css';
const Home = () => {
  return (
    <div>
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
        <div className={styles.mainsection}>
          <div className={styles.part1}>
          <h1>WebTech</h1>
          <p>This is the best website you can find for webtech lalalalalalalalalalal You should defnetly join this for your own gogod.</p>
          </div>
          <div className={styles.part2}>
            <img src='public\techimg.jpg'></img>
          </div>

          </div>
      <footer>&copy; 2026 . All rights reserved</footer>
    </div>
  );
};

export default Home;
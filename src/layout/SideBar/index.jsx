import { Link } from "react-router-dom";
import styles from "./style.module.scss";

const SideBar = () => {
  return (
    <div className={styles.sideBar}>
      <ul className={styles.menu}>
        <li>
          <Link to="/">ホーム</Link>
        </li>
        <li>
          <Link to="/customer">顧客リスト</Link>
        </li>
        <li>
          <Link to="/chart">チャート</Link>
        </li>
        <li>
          <Link to="/logout">ログアウト</Link>
        </li>
      </ul>
    </div>
  );
};

export default SideBar;

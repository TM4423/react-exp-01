import HomeIcon from "@mui/icons-material/Home";
import MailIcon from "@mui/icons-material/Mail";
import Badge from "@mui/material/Badge";
import styles from "./style.module.scss";

const Header = () => {
  return (
    <div className={styles.header}>
      <h1>管理画面</h1>

      <div className={styles.header__menu}>
        <HomeIcon />
        <Badge badgeContent={4} color="primary">
          <MailIcon color="action" />
        </Badge>
        <p>ユーザー名</p>
      </div>
    </div>
  );
};

export default Header;

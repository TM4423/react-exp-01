import Header from "../../layout/Header";
import SideBar from "../../layout/SideBar";
import styles from "./style.module.scss";

const Home = () => {
  return (
    <>
      <Header />
      <div className={styles.home}>
        <SideBar />
        <div className={styles.contents}></div>
      </div>
    </>
  );
};

export default Home;

function Nav(){
    const styles={
        nav :{
            display : "flex",
            justifyContent:"space-between",
            background :"blue",
            color:"black",
            alignItems: "center",
            color: "#fff",
            padding: "15px 40px",
        },
        soft :{
            color:"orange",
            margin:"0",
            textShadow :"10px 10px 2px green",
        },
        menu :{
            display:"flex",
            gap :"10px",
            listStyle :"none",
        },  
    }
    return (
    <nav style={styles.nav}>
    <h1 style={styles.soft}>Softcrayons</h1>
        <ul style={styles.menu}>
            <li>Home</li>
            <li>About</li>
            <li>Section</li>
            <li>Catagary</li>
        </ul>
    </nav>
    );
}
export default Nav
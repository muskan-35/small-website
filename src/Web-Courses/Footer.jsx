function Footer(){
    const styles={
        footer: {
            background:"black",
            color :"#fff",
            textAlign :"center",
            padding :"20px",
            marginTop :"10px",
        },
    }
    return (
    <footer style={styles.footer}>
       <p>© {new Date().getFullYear()} TechWired. All rights reserved.</p>
    </footer>
    );
}
export default Footer
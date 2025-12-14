function openModal() { 
    const modal = document.getElementById("modalWindow"); 
    if (!modal) return; 

    modal.style.display = "flex"; 
    modal.classList.add("modal--active"); 
} 

function closeModal() { 
    const modal = document.getElementById("modalWindow"); 
    if (!modal) return; 

    modal.classList.remove("modal--active"); 

    setTimeout(() => { 
        modal.style.display = "none";
    }, 200); 
} 

document.addEventListener("click", (e) => { 
    const modal = document.getElementById("modalWindow"); 
    if (!modal) return; 

    if (e.target === modal) closeModal(); 
});  

const btnPrimary = document.querySelector(".btn--primary"); 
const btnSecondary = document.querySelector(".btn--secondary"); 

btnPrimary.addEventListener("click", () => { 
    btnPrimary.classList.add("btn--active"); 
    btnPrimary.classList.remove("btn--inactive");  

    btnSecondary.classList.add("btn--inactive"); 
    btnSecondary.classList.remove("btn-active"); 
}); 

btnSecondary.addEventListener("click", () => { 
    btnSecondary.classList.add("btn--active"); 
    btnSecondary.classList.remove("btn--inactive"); 

    btnPrimary.classList.add("btn--inactive"); 
    btnPrimary.classList.remove("btn--active");
}); 

document.querySelectorAll(".carta_toggle").forEach(button => { 
    button.addEventListener("click", () => { 
        const info = button.previousElementSibling; 

        info.classList.toggle("carta_info--visible"); 

        if (info.classList.contains("carta_info--visible")) {
            button.textContent = "Leer menos";
        } else { 
            button.textContent = "Leer más";
        }
    });
}); 

const btn = document.getElementById("btnenviar"); 
const nombre = document.getElementById("camponombre");
const ciudad = document.getElementById("campociudad");
const terminos = document.getElementById("campoterminos");
const mserror = document.getElementById("mserror");
const modal = document.getElementById("modalform"); 

btn.addEventListener("click", () => { 
    let valido = true; 

    [nombre, ciudad].forEach(i => i.classList.remove("error"));  
    campoterminos.classList.remove("error"); 
    mserror.style.display = "none"; 

    if (nombre.value.trim() === "" ) { 
        valido = false; 
        nombre.classList.add("error"); 
    } 

    if (ciudad.value.trim() === "") { 
        valido = false;
        ciudad.classList,add("error"); 
    } 

    if (!terminos.checked) { 
        valido = false; 
        terminos.classList.add("error"); 
    } 

    if (!valido) { 
        mserror.style.display = "block"; 
        return;
    }  

    modal.style.display = "flex"; 

    nombre.value = ""; 
    ciudad.value = ""; 
    terminos.checked = false;

}); 

modal.addEventListener("click", () => { 
    modal.style.display = "none";
});

document.addEventListener("click", (e) => { 
    if (e.target === modalform) { 
        cerrarmodalform();
    }
});

document.querySelectorAll(".accordi_header").forEach(header => { 
    header.addEventListener("click", () => {  
        const content = header.nextElementSibling; 

        if (content.style.display === "block") { 
            content.style.display ="none"; 
        } else { 
            content.style.display = "block"; 
        }
    });
}); 

const menuLinks = document.querySelectorAll("navbar_menu a"); 

menuLinks.forEach(link => { 
    link.addEventListener("click", () => { 
        menuLinks.forEach(l => l.classList.remove("active")); 
        link.classList.add("active");
    });
}); 

const burger = document.querySelector(".navbar_burger"); 
const menu = document.querySelector(".navbar_menu"); 

if (burger && menu) { 
    burger.addEventListener("click", () => { 
        menu.classList.toggle("navbar_menu--open"); 
    });
}  

document.querySelectorAll(".tab_btn").forEach(btn => { 
    btn.addEventListener("click", () => { 
        const tabtarjet = btn.dataset.tab; 

        document.querySelectorAll(".tab_btn").forEach(b => b.classList.remove("active")); 

        btn.classList.add("active"); 

        document.querySelectorAll(".tab_content").forEach(content => { 
            content.classList.remove("active");
        }); 

        document.getElementById(tabtarjet).classList.add("active"); 
    });
});

console.log("%cSistema UI cargado", "color : #c92a2a; font-size: 14px;");
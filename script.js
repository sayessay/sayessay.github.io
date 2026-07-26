/* ===========================
   RESET
=========================== */

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

:root{

    --bg:#F7F5F1;
    --card:#FFFFFF;
    --line:#DDD7CF;
    --text:#262626;
    --sub:#8E8E8E;

}

body{

    background:var(--bg);

    font-family:"Pretendard",sans-serif;

    color:var(--text);

    min-height:100vh;

    display:flex;

    justify-content:center;

    align-items:center;

    padding:70px 30px;

}


/* ===========================
   WRAPPER
=========================== */

.wrapper{

    width:100%;

    max-width:980px;

}


/* ===========================
   TITLE
=========================== */

.title{

    text-align:center;

    font-size:40px;

    font-weight:800;

    letter-spacing:4px;

}

.subtitle{

    margin-top:12px;

    margin-bottom:60px;

    text-align:center;

    color:var(--sub);

    font-size:15px;

}


/* ===========================
   TOP
=========================== */

.top-section{

    display:flex;

    justify-content:center;

    gap:48px;

}


/* ===========================
   CARD
=========================== */

.palette-card,
.pair-card{

    background:var(--card);

    border:1px solid var(--line);

    border-radius:10px;

    overflow:hidden;

    transition:.25s;

}

.palette-card:hover,
.pair-card:hover{

    transform:translateY(-4px);

    box-shadow:0 12px 28px rgba(0,0,0,.06);

}


/* ===========================
   CARD SIZE
=========================== */

.palette-card{

    width:260px;

}

.pair-card{

    width:420px;

    margin:auto;

}


/* ===========================
   INPUT
=========================== */

.name-input{

    width:100%;

    height:48px;

    border:none;

    border-bottom:1px solid var(--line);

    background:none;

    outline:none;

    padding:0 18px;

    font-size:17px;

    font-weight:600;

    font-family:inherit;

}

.name-input::placeholder{

    color:#A9A9A9;

}


/* ===========================
   IMAGE
=========================== */

.image-box{

    height:360px;

    display:flex;

    justify-content:center;

    align-items:center;

    position:relative;

    cursor:pointer;

    overflow:hidden;

    background:white;

}

.pair-image{

    height:420px;

}

.preview-image{

    position:absolute;

    inset:0;

    width:100%;

    height:100%;

    object-fit:cover;

    display:none;

}

.upload-text{

    font-size:72px;

    color:#CBC6BF;

    user-select:none;

}


/* ===========================
   FOOTER
=========================== */

.footer{

    height:50px;

    border-top:1px solid var(--line);

    display:flex;

    justify-content:space-between;

    align-items:center;

    padding:0 16px;

}

.hex-code{

    font-size:14px;

    letter-spacing:1px;

    font-weight:600;

    cursor:pointer;

}


/* ===========================
   COLOR BUTTON
=========================== */

.picker-button{

    border:none;

    background:none;

    cursor:pointer;

    font-size:19px;

    transition:.2s;

}

.picker-button:hover{

    transform:scale(1.15);

}


/* ===========================
   PAIR
=========================== */

.pair-section{

    display:flex;

    justify-content:center;

    margin-top:60px;

}

.pair-footer{

    justify-content:center;

    font-weight:700;

}


/* ===========================
   SAVE BUTTON
=========================== */

.button-area{

    display:flex;

    justify-content:center;

    margin-top:48px;

}

#saveButton{

    border:none;

    background:#222;

    color:white;

    padding:14px 32px;

    border-radius:999px;

    font-size:15px;

    font-family:inherit;

    cursor:pointer;

    transition:.25s;

}

#saveButton:hover{

    transform:translateY(-2px);

    background:#111;

}


/* ===========================
   MOBILE
=========================== */

@media(max-width:860px){

    .top-section{

        flex-direction:column;

        align-items:center;

    }

    .pair-card{

        width:260px;

    }

    .pair-image{

        height:360px;

    }

    .title{

        font-size:30px;

    }

}

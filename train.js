console.log('train task ishga tushdi!');
/*
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/main.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" rel="stylesheet"/>
    <script src="//maxcdn.bootstrapcdn.com/bootstrap/4.1.1/js/bootstrap.min.js"></script>
</head>
<body>
    <div class="frame">
        <div class="main_frame">
            <div class="left_frame">
                
                <div class="left_1">
                    <div class="left_1_1">
                        <img src="/author/images/Profile.png" alt="">
                    </div>
                    <div class="left_1_2"><%=user.name%></div>
                    <div class="left_1_3"><%=user.profession%></div>
                    <div class="left_icons">
                        <a class="link_href" href="">
                            <div class="icon">
                                <img src="/author/icon/media1.svg" class="icon_1" alt="">
                            </div>
                        </a>
                        <a class="link_href" href="">
                            <div class="icon">
                                <img src="/author/icon/media2.svg" class="icon_1" alt="">
                            </div>
                        </a>
                        <a class="link_href" href="">
                            <div class="icon">
                                <img src="/author/icon/media3.svg" class="icon_1" alt="">
                            </div>
                        </a>
                        <a class="link_href" href="">
                            <div class="icon">
                                <img src="/author/icon/media4.svg" class="icon_1" alt="">
                            </div>
                        </a>
                        <a class="link_href" href="">
                            <div class="icon">
                                <img src="/author/icon/media5.svg" class="icon_1" alt="">
                            </div>
                        </a>
                        <a class="link_href" href="">
                            <div class="icon">
                                <img src="/author/icon/media6.svg" class="icon_1" alt="">
                            </div>
                        </a>
                    </div>
                </div>
                <div class="marginer"></div>
                <div class="left_2">
                    <div class="content_left">
                       <span>Age:</span>
                        <span>Residence:</span>
                        <span>Freelance:</span>
                        <span>Address:</span>
                    </div>
                    <div class="content_right">
                        <span>24</span>
                        <span>BD</span>
                        <span style="color: rgb(70, 192, 70);">Available</span>
                        <span>Dhaka,Bangladesh</span>
                    </div>

                </div>
                <div class="marginer"></div>
                <div class="left_3">
                    <div class="top">
                        <span>Languages</span>
                    </div>
                    <div class="bott">
                        <div class="lang">
                            <span>Bangla</span>
                            <span>100%</span>
                        </div>
                        <div class="line">
                            <div class="in_line1"></div>
                        </div>
                        <div class="lang">
                            <span>Engish</span>
                            <span>80%</span>
                        </div>
                        <div class="line">
                            <div class="in_line2"></div>
                        </div>
                        <div class="lang">
                            <span>Spanish</span>
                            <span>60%</span>
                        </div>
                        <div class="line">
                            <div class="in_line3"></div>
                        </div>
                    </div>
                </div>
                <div class="marginer"></div>
                <div class="left_4">
                    <div class="top">
                        <span>Skills</span>
                    </div>
                    <div class="bott" style="height: 200px;">
                        <div class="lang">
                            <span>Html</span>
                            <span>100%</span>
                        </div>
                        <div class="line">
                            <div class="in_line1"></div>
                        </div>
                        <div class="lang">
                            <span>Css</span>
                            <span>80%</span>
                        </div>
                        <div class="line">
                            <div class="in_line2"></div>
                        </div>
                        <div class="lang">
                            <span>Js</span>
                            <span>60%</span>
                        </div>
                        <div class="line">
                            <div class="in_line3"></div>
                        </div>
                        <div class="lang">
                            <span>PHP</span>
                            <span>60%</span>
                        </div>
                        <div class="line">
                            <div class="in_line3"></div>
                        </div>
                        <div class="lang">
                            <span>WorldPress</span>
                            <span>60%</span>
                        </div>
                        <div class="line">
                            <div class="in_line3"></div>
                        </div>
                        
                    </div>
                </div>
                <div class="marginer"></div>
                <div class="left_5">
                    <div class="top_extra">
                        <span>EXTRA Skills</span>
                    </div>
                    <div class="content">
                        <div class="cons">
                            <img src="/author/icon/cubic2.svg" alt="">
                            <span>Bootstrap, Materialize</span>
                        </div>
                        <div class="cons">
                            <img src="/author/icon/cubic2.svg" alt="">
                            <span>Stylus, Sass, Less</span>
                        </div>
                        <div class="cons">
                            <img src="/author/icon/cubic2.svg" alt="">
                            <span>Gulp, Webpack, Grunt</span>
                        </div>
                        <div class="cons">
                            <img src="/author/icon/cubic2.svg" alt="">
                            <span>GIT Knowledge</span>
                        </div>
                    </div>
                </div>
                
            </div>
            <div class="midd_frame">
                <div class="midd_top">
                    <div class="kubic_boxs">
                        <img src="/author/icon/kubic.svg" alt="">
                    </div>

                    <div class="left_page">
                        <span>Doctor neurologists in OHSU Hospital</span>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et, volutpat feugiat placerat lobortis. Natoque rutrum semper sed suspendisse nunc lectus.</p>
                        <button><span>HIRE ME -></span></button>
                    </div>
                    <div class="right_page">
                        
                    </div>
                </div>
                <div class="midd_midd">
                    <span>My services</span>
                    <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. lorem ipsum</p>
                </div>
                <div class="midd_bott">
                    <div class="con_boxes1">
                        <div class="box">
                            <div class="img">
                                <img src="/author/btn_icon/servis1.svg" alt="">
                            </div>
                            <div class="text">
                                <span>web development</span>
                                <p>blog, e-commerce</p>
                            </div>
                        </div>
                        <div class="box">
                            <div class="img">
                                <img src="/author/btn_icon/servis2.svg" alt="">
                            </div>
                            <div class="text">
                                <span>uI/uX design</span>
                                <p>Mobile app, website design</p>
                            </div>
                        </div>
                        <div class="box">
                            <div class="img">
                                <img src="/author/btn_icon/servis3.svg" alt="">
                            </div>
                            <div class="text">
                                <span>sound design</span>
                                <p>Voice Over, Beat Making</p>
                            </div>
                        </div>
                    </div>
                    <div class="con_boxes2">
                        <div class="box">
                            <div class="img">
                                <img src="/author/btn_icon/servis4.svg" alt="">
                            </div>
                            <div class="text">
                                <span>game design</span>
                                <p>Character Design, Props & Objects</p>
                            </div>
                        </div>
                        <div class="box">
                            <div class="img">
                                <img src="/author/btn_icon/servis5.svg" alt="">
                            </div>
                            <div class="text">
                                <span>photography</span>
                                <p>portrait, product photography</p>
                            </div>
                        </div>
                        <div class="box">
                            <div class="text">
                                <span>advertising</span>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam 
                                in ac dictum a urna viverra morbi. 
                                </p>
                                <div class="aa">
                                    <a href="">ORDER NOW ></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="right_frame">
                <div class="topp">
                    <img src="/author/btn_icon/nigt.svg" alt="">
                    <img src="/author/btn_icon/menu.svg" alt="" class="top">
                </div>
                <div class="butts">
                    <div class="butt">
                        <img src="/author/btn_icon/menu1.svg" alt="">
                    </div>
                    <div class="buttt">
                        <img src="/author/btn_icon/menu2.svg" alt="">
                    </div>
                    <div class="buttt">
                        <img src="/author/btn_icon/menu3.svg" alt="">
                    </div>
                    <div class="buttt">
                        <img src="/author/btn_icon/menu4.svg" alt="">
                    </div>
                    <div class="buttt">
                        <img src="/author/btn_icon/menu5.svg" alt="">
                    </div>
                    <div class="buttt">
                        <img src="/author/btn_icon/menu6.svg" alt="">
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>

*/
// lesson 19 framework

/* 
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Harid</title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX" crossorigin="anonymous">

</head>
<body style="background-color: rgb(240, 191, 126);">
    <div class="container">
        <h1 class="display-4 text-center py-1">REJA VA MAQSADLAR</h1>

        <div class="jumbotron p-3 shadow-sm">
          <form id="create-form" action="/create-item" method="POST">
            <div class="d-flex align-items-center">
              <input
                id="create-field"
                name="item"
                autofocus
                autocomplete="off"
                class="form-control mr-3"
                type="text"
                style="flex: 1"
              />
              <button class="btn btn-primary" style="border-radius: 20px">
                Yangi Harid Qushish
              </button>
            </div>
          </form>
        </div>
    </div>
</body>
</html>
*/
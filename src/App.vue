<template>
<div class="vue-app" :class="{ 'is-celebrating': fireworksVisible || finaleVisible, 'is-gift-animating': currentPage === pageIndex('gift') && giftPhase !== 'idle' }">
<div class="film-grain" aria-hidden="true"></div>
    <div class="snowfall" id="snowfall" aria-hidden="true"></div>
    <header class="topbar"><a class="wordmark" href="#top" @click.prevent="goTo(pageIndex('cover'))"><span>✳</span> {{ config.brand.wordmark }}</a><div class="step-progress" role="progressbar" :aria-label="config.ui.progressLabel" aria-valuemin="1" :aria-valuemax="config.navigation.pages.length" :aria-valuenow="currentPage + 1"><i v-for="(_, index) in config.navigation.pages" :key="index" :class="{ current: index === currentPage, done: index < currentPage }"></i></div><span class="topbar-note">{{ config.brand.filmCreditPrefix }} {{ config.people.sender }}</span></header>
    <button class="step-sidebar-toggle" type="button" :aria-expanded="sidebarOpen" aria-controls="step-sidebar" @click="sidebarOpen = !sidebarOpen"><span aria-hidden="true">☰</span> {{ config.navigation.toggle }}</button>
    <button class="step-sidebar-backdrop" type="button" :aria-label="config.navigation.close" v-show="sidebarOpen" @click="sidebarOpen = false"></button>
    <nav id="step-sidebar" class="step-sidebar" :class="{ 'is-open': sidebarOpen }" :aria-label="config.navigation.ariaLabel">
      <div class="step-sidebar-heading"><div><span class="sidebar-overline">{{ config.navigation.overline }}</span><strong>{{ config.navigation.title }}</strong></div><button class="step-sidebar-close" type="button" :aria-label="config.navigation.close" @click="sidebarOpen = false">×</button></div>
      <ol class="step-sidebar-list">
        <li v-for="(page, index) in config.navigation.pages" :key="page.key"><button type="button" :data-go="index" :class="{ 'is-current': currentPage === index }" :aria-current="currentPage === index ? 'step' : undefined"><span>{{ pageNumber(index) }}</span><b>{{ text(page.label) }}</b></button></li>
      </ol>
      <p class="sidebar-footer">{{ config.people.sender }} <span>{{ config.navigation.footerHeart }}</span> {{ config.people.recipient }}</p>
    </nav>
    <main id="top">
      <section v-if="currentPage === pageIndex('cover')" class="opening scene page-step is-active" id="opening" :data-page="pageIndex('cover')" :class="{ 'is-active': currentPage === pageIndex('cover') }" :aria-hidden="currentPage !== pageIndex('cover')">
        <svg class="poster-frame" viewBox="0 0 650 1080" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="baubleGold" cx="32%" cy="27%" r="72%"><stop stop-color="#f4f6ff"/><stop offset=".28" stop-color="#a7bce8"/><stop offset=".7" stop-color="#5d78b6"/><stop offset="1" stop-color="#263d78"/></radialGradient>
            <radialGradient id="baubleRed" cx="32%" cy="27%" r="72%"><stop stop-color="#f9ece4"/><stop offset=".27" stop-color="#d39a9e"/><stop offset=".7" stop-color="#9a4f61"/><stop offset="1" stop-color="#542b46"/></radialGradient>
            <radialGradient id="baubleGarnet"><stop stop-color="#f5dfd0"/><stop offset=".42" stop-color="#a96570"/><stop offset="1" stop-color="#542b46"/></radialGradient>
            <linearGradient id="goldRibbon"><stop stop-color="#fff0a5"/><stop offset=".5" stop-color="#c99436"/><stop offset="1" stop-color="#f4d77a"/></linearGradient><linearGradient id="giftBlue" x1="0" y1="0" x2="100%" y2="100%"><stop stop-color="#8faee0"></stop><stop offset=".42" stop-color="#5f83c1"></stop><stop offset="1" stop-color="#35578f"></stop></linearGradient>
            <pattern id="giftDots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3" fill="#86b5ed"/><circle cx="17" cy="17" r="2.2" fill="#86b5ed"/></pattern>
          </defs>
          <rect x="48" y="42" width="554" height="996" fill="none" stroke="#ffd236" stroke-width="3"/>
          <g class="poster-gifts" stroke="#dbb354" stroke-width="3">
            <g class="poster-gift" transform="translate(18 16) rotate(-13 55 55)"><rect class="gift-hit-area" x="-10" y="-10" width="120" height="120" fill="transparent" stroke="none"></rect><rect class="gift-base" x="2" y="5" width="96" height="98" rx="12" fill="#35548c"></rect><g class="gift-confetti"><path d="m37 33 3-7 3 7 7 3-7 3-3 7-3-7-7-3z"></path><path d="m64 58 2-5 2 5 5 2-5 2-2 5-2-5-5-2z"></path><circle cx="28" cy="63" r="3"></circle></g><g class="gift-lid"><g class="gift-surface"><rect class="gift-face" width="100" height="100" rx="12" fill="url(#giftBlue)"></rect><rect class="gift-dots" width="100" height="100" rx="12" fill="url(#giftDots)"></rect><path class="gift-edge" d="M12 2H88Q98 2 98 12V88Q98 98 88 98H12Q2 98 2 88V12Q2 2 12 2z"></path></g><path class="gift-ribbon" d="M42 0h16v100h-16zM0 35h100v16H0z" fill="url(#goldRibbon)"></path><path class="gift-ribbon-light" d="M47 1v98M1 40h98"></path><path class="gift-bow-tail" d="M46 46q-8 14-17 23l13-4 7-13M54 46q8 14 17 23l-13-4-7-13"></path><path class="gift-bow-left" d="M50 43C37 39 14 15 23 8C35 2 47 25 50 43z"></path><path class="gift-bow-right" d="M50 43C63 39 86 15 77 8C65 2 53 25 50 43z"></path><path class="gift-bow-fold" d="M25 11Q35 20 43 35M75 11Q65 20 57 35"></path><ellipse class="gift-knot" cx="50" cy="43" rx="6" ry="5"></ellipse></g></g>
            <g class="poster-gift" transform="translate(515 12) rotate(14 55 50)"><rect class="gift-hit-area" x="-10" y="-10" width="124" height="120" fill="transparent" stroke="none"></rect><rect class="gift-base" x="2" y="5" width="100" height="98" rx="12" fill="#35548c"></rect><g class="gift-confetti"><path d="m39 33 3-7 3 7 7 3-7 3-3 7-3-7-7-3z"></path><path d="m66 58 2-5 2 5 5 2-5 2-2 5-2-5-5-2z"></path><circle cx="30" cy="63" r="3"></circle></g><g class="gift-lid"><g class="gift-surface"><rect class="gift-face" width="104" height="100" rx="12" fill="url(#giftBlue)"></rect><rect class="gift-dots" width="104" height="100" rx="12" fill="url(#giftDots)"></rect><path class="gift-edge" d="M12 2H92Q102 2 102 12V88Q102 98 92 98H12Q2 98 2 88V12Q2 2 12 2z"></path></g><path class="gift-ribbon" d="M44 0h16v100h-16zM0 35h104v16H0z" fill="url(#goldRibbon)"></path><path class="gift-ribbon-light" d="M49 1v98M1 40h102"></path><path class="gift-bow-tail" d="M48 46q-8 14-17 23l13-4 7-13M56 46q8 14 17 23l-13-4-7-13"></path><path class="gift-bow-left" d="M52 43C39 39 16 15 25 8C37 2 49 25 52 43z"></path><path class="gift-bow-right" d="M52 43C65 39 88 15 79 8C67 2 55 25 52 43z"></path><path class="gift-bow-fold" d="M27 11Q37 20 45 35M77 11Q67 20 59 35"></path><ellipse class="gift-knot" cx="52" cy="43" rx="6" ry="5"></ellipse></g></g>
            <g class="poster-gift" transform="translate(8 902) rotate(-14 48 48)"><rect class="gift-hit-area" x="-10" y="-10" width="113" height="113" fill="transparent" stroke="none"></rect><rect class="gift-base" x="2" y="5" width="89" height="91" rx="10" fill="#35548c"></rect><g class="gift-confetti"><path d="m33.5 30 3-7 3 7 7 3-7 3-3 7-3-7-7-3z"></path><path d="m60.5 55 2-5 2 5 5 2-5 2-2 5-2-5-5-2z"></path><circle cx="24.5" cy="60" r="3"></circle></g><g class="gift-lid"><g class="gift-surface"><rect class="gift-face" width="93" height="93" rx="10" fill="url(#giftBlue)"></rect><rect class="gift-dots" width="93" height="93" rx="10" fill="url(#giftDots)"></rect><path class="gift-edge" d="M10 2H83Q91 2 91 10V83Q91 91 83 91H10Q2 91 2 83V10Q2 2 10 2z"></path></g><path class="gift-ribbon" d="M38.5 0h16v93h-16zM0 32h93v16H0z" fill="url(#goldRibbon)"></path><path class="gift-ribbon-light" d="M43.5 1v91M1 37h91"></path><path class="gift-bow-tail" d="M42.5 43q-8 14-17 23l13-4 7-13M50.5 43q8 14 17 23l-13-4-7-13"></path><path class="gift-bow-left" d="M46.5 40C33.5 36 10.5 12 19.5 5C31.5 -1 43.5 22 46.5 40z"></path><path class="gift-bow-right" d="M46.5 40C59.5 36 82.5 12 73.5 5C61.5 -1 49.5 22 46.5 40z"></path><path class="gift-bow-fold" d="M21.5 8Q31.5 17 39.5 32M71.5 8Q61.5 17 53.5 32"></path><ellipse class="gift-knot" cx="46.5" cy="40" rx="6" ry="5"></ellipse></g></g>
            <g class="poster-gift" transform="translate(532 902) rotate(12 48 48)"><rect class="gift-hit-area" x="-10" y="-10" width="113" height="113" fill="transparent" stroke="none"></rect><rect class="gift-base" x="2" y="5" width="89" height="91" rx="10" fill="#35548c"></rect><g class="gift-confetti"><path d="m33.5 30 3-7 3 7 7 3-7 3-3 7-3-7-7-3z"></path><path d="m60.5 55 2-5 2 5 5 2-5 2-2 5-2-5-5-2z"></path><circle cx="24.5" cy="60" r="3"></circle></g><g class="gift-lid"><g class="gift-surface"><rect class="gift-face" width="93" height="93" rx="10" fill="url(#giftBlue)"></rect><rect class="gift-dots" width="93" height="93" rx="10" fill="url(#giftDots)"></rect><path class="gift-edge" d="M10 2H83Q91 2 91 10V83Q91 91 83 91H10Q2 91 2 83V10Q2 2 10 2z"></path></g><path class="gift-ribbon" d="M38.5 0h16v93h-16zM0 32h93v16H0z" fill="url(#goldRibbon)"></path><path class="gift-ribbon-light" d="M43.5 1v91M1 37h91"></path><path class="gift-bow-tail" d="M42.5 43q-8 14-17 23l13-4 7-13M50.5 43q8 14 17 23l-13-4-7-13"></path><path class="gift-bow-left" d="M46.5 40C33.5 36 10.5 12 19.5 5C31.5 -1 43.5 22 46.5 40z"></path><path class="gift-bow-right" d="M46.5 40C59.5 36 82.5 12 73.5 5C61.5 -1 49.5 22 46.5 40z"></path><path class="gift-bow-fold" d="M21.5 8Q31.5 17 39.5 32M71.5 8Q61.5 17 53.5 32"></path><ellipse class="gift-knot" cx="46.5" cy="40" rx="6" ry="5"></ellipse></g></g>
          </g>
          <g class="poster-pines" fill="none" stroke-linecap="round"><path class="pine-spine" d="M3 100Q94 121 148 197M638 134Q558 150 520 219M4 596Q58 579 93 537M640 600Q583 580 553 535M0 920Q78 901 117 850M639 916Q570 895 535 849"></path><path class="pine-twigs" d="M37.9 110.6Q45.3 102.6 52.5 92.2M37.9 110.6Q38.7 119.7 37.9 130.3M63.7 122.2Q71.7 115.7 79.7 106.8M63.7 122.2Q63.6 131 61.9 140.8M89.1 137.7Q97.5 132.7 106.2 125.6M89.1 137.7Q88.1 146 85.5 155M112.3 156.3Q120.8 152.9 129.9 147.5M112.3 156.3Q110.6 164.1 107.3 172.2M129.8 174.1Q138.2 171.9 147.3 167.8M129.8 174.1Q127.7 181.3 123.9 188.7M607.7 142.5Q607.4 153.4 608.9 166M607.7 142.5Q601.1 136.2 594.7 127.7M585.8 152.4Q586.8 162.7 589.7 174.3M585.8 152.4Q578.6 147.4 571.4 140.5M565 165.8Q567.2 175.3 571.4 185.8M565 165.8Q557.4 162.5 549.6 157.2M546.6 182.4Q549.8 191 555.1 200.1M546.6 182.4Q538.9 180.6 530.8 177M533.2 198.3Q537.1 206.1 543 214.2M533.2 198.3Q525.7 197.7 517.7 195.5M24.8 588.2Q24.5 577.4 22.3 564.9M24.8 588.2Q31.8 594.2 38.6 602.2M40.4 580.5Q39.3 570.3 36.4 558.6M40.4 580.5Q47.7 585.4 54.9 592.3M55.9 571Q54.2 561.4 50.5 550.7M55.9 571Q63.3 574.7 70.9 580.3M70.3 560Q68 551 63.7 541.4M70.3 560Q77.7 562.5 85.4 566.9M81.3 549.8Q78.6 541.5 74.1 532.6M81.3 549.8Q88.6 551.5 96.3 554.9M618.3 591Q610.3 598.3 602.2 608.1M618.3 591Q618.3 581.8 620 571.4M602.5 582.4Q594.1 588.4 585.4 596.7M602.5 582.4Q603.1 573.6 605.5 563.9M587.2 571.8Q578.5 576.3 569.5 583.1M587.2 571.8Q588.5 563.6 591.6 554.7M573.4 559.8Q564.8 562.8 555.5 568M573.4 559.8Q575.3 552.1 579 544.1M563.3 548.8Q554.8 550.7 545.5 554.5M563.3 548.8Q565.6 541.6 569.7 534.3M29.6 911.1Q30 900.3 28.6 887.7M29.6 911.1Q36.2 917.5 42.5 926M51.1 902.2Q50.6 891.9 48.3 880.1M51.1 902.2Q58.1 907.5 64.9 914.8M71.7 890.9Q70.4 881.2 67.2 870.4M71.7 890.9Q79 894.9 86.3 900.9M90.1 877.7Q88 868.8 83.9 859M90.1 877.7Q97.5 880.4 105.1 885M103.5 865.5Q100.8 857.2 96.1 848.4M103.5 865.5Q110.9 867.1 118.5 870.5M612.8 906.6Q605.2 914.4 597.7 924.6M612.8 906.6Q612.3 897.4 613.4 887M593.7 897.6Q585.7 904.2 577.7 913M593.7 897.6Q593.8 888.9 595.6 879.1M575.4 886.7Q567.1 891.9 558.6 899.2M575.4 886.7Q576.2 878.4 578.6 869.4M559.1 874.3Q550.6 878.1 541.8 883.8M559.1 874.3Q560.4 866.6 563.5 858.3M547.1 863.1Q538.7 865.6 529.8 870M547.1 863.1Q548.9 855.8 552.4 848.2"></path><path class="pine-needles" d="M26 106.4L31.2 97M26 106.4L24.7 117M35.4 109.7L40.8 100.7M35.4 109.7L33.7 120M44.5 113.2L50.3 104.7M44.5 113.2L42.5 123.3M53.5 117.2L59.4 109.1M53.5 117.2L51.1 126.9M62.2 121.4L68.3 113.8M62.2 121.4L59.5 130.9M70.6 126L77 118.9M70.6 126L67.7 135.2M78.9 131L85.4 124.3M78.9 131L75.7 139.8M86.9 136.2L93.6 130M86.9 136.2L83.5 144.7M94.7 141.8L101.5 136M94.7 141.8L91.1 150M102.3 147.7L109.2 142.4M102.3 147.7L98.5 155.6M109.7 154L116.6 149.1M109.7 154L105.7 161.5M116.8 160.6L123.8 156.2M116.8 160.6L112.6 167.8M123.7 167.5L130.7 163.5M123.7 167.5L119.4 174.4M130.4 174.8L137.4 171.2M130.4 174.8L126 181.3M42.3 105.1L40.4 101.2M42.3 105.1L45.9 105.5M45.9 100.5L44.4 96.9M45.9 100.5L49.2 100.7M49.6 95.9L48.4 92.6M49.6 95.9L52.5 95.8M37.9 116.5L41.8 118.1M37.9 116.5L34.8 118.1M37.9 121.4L41.3 123M37.9 121.4L35.2 123M37.9 126.3L40.8 127.9M37.9 126.3L35.6 127.9M68.5 117.6L67.1 113.6M68.5 117.6L72 118.6M72.5 113.8L71.5 110.1M72.5 113.8L75.7 114.5M76.5 109.9L75.8 106.6M76.5 109.9L79.4 110.3M63.2 127.8L66.9 129.7M63.2 127.8L59.9 129M62.7 132.5L65.9 134.3M62.7 132.5L59.8 133.7M62.2 137.1L65 138.9M62.2 137.1L59.8 138.4M94.2 134.1L93.3 129.9M94.2 134.1L97.4 135.6M98.5 131L97.9 127.3M98.5 131L101.4 132.3M102.7 128L102.4 124.7M102.7 128L105.4 128.9M88 142.9L91.5 145.1M88 142.9L84.6 143.6M87.1 147.2L90.1 149.3M87.1 147.2L84.1 148M86.2 151.5L88.8 153.5M86.2 151.5L83.6 152.4M117.5 153.7L117.2 149.5M117.5 153.7L120.4 155.8M121.9 151.5L121.8 147.7M121.9 151.5L124.6 153.2M126.3 149.3L126.4 146M126.3 149.3L128.8 150.6M110.8 161.1L114.1 163.6M110.8 161.1L107.4 161.4M109.5 165.1L112.4 167.4M109.5 165.1L106.5 165.5M108.3 169L110.6 171.2M108.3 169L105.6 169.6M135 172.2L135.1 168M135 172.2L137.5 174.6M139.4 170.6L139.7 166.9M139.4 170.6L141.7 172.7M143.8 169.1L144.2 165.8M143.8 169.1L146 170.8M128 178.5L131.1 181.1M128 178.5L124.6 178.5M126.5 182.1L129.2 184.6M126.5 182.1L123.5 182.3M125 185.8L127.3 188.1M125 185.8L122.4 186.1M617.9 139.1L619.1 149.7M617.9 139.1L612.9 129.6M609.8 141.7L611.4 152.1M609.8 141.7L604.5 132.7M602 144.7L604 154.8M602 144.7L596.4 136.2M594.5 148.1L596.8 157.8M594.5 148.1L588.5 140M587.1 151.7L589.9 161.1M587.1 151.7L580.9 144.1M580.1 155.7L583.2 164.7M580.1 155.7L573.6 148.6M573.3 159.9L576.7 168.7M573.3 159.9L566.5 153.4M566.7 164.5L570.5 172.9M566.7 164.5L559.8 158.5M560.4 169.5L564.4 177.5M560.4 169.5L553.4 164M554.4 174.7L558.7 182.3M554.4 174.7L547.2 169.8M548.6 180.3L553.1 187.5M548.6 180.3L541.3 175.9M543.1 186.2L547.8 193M543.1 186.2L535.7 182.3M537.8 192.4L542.6 198.8M537.8 192.4L530.5 189M532.8 198.9L537.8 205M532.8 198.9L525.5 196M608.1 149.6L612 151.2M608.1 149.6L605 151.6M608.4 155.4L611.9 157.1M608.4 155.4L605.7 157.4M608.7 161.3L611.7 163M608.7 161.3L606.5 163.3M603.8 138.1L599.8 139.5M603.8 138.1L605.1 134.8M600.6 134.4L597 135.4M600.6 134.4L601.6 131.4M597.3 130.7L594.1 131.4M597.3 130.7L598 128M587 159L591.2 160M587 159L584.2 161.3M588 164.4L591.6 165.6M588 164.4L585.6 166.7M589 169.9L592.1 171.2M589 169.9L587 172.1M581.5 148.8L577.9 150.9M581.5 148.8L582.4 145.5M577.9 145.8L574.6 147.5M577.9 145.8L578.5 142.8M574.3 142.9L571.3 144.1M574.3 142.9L574.7 140.1M566.9 171.8L571.2 172.2M566.9 171.8L564.5 174.4M568.5 176.8L572.3 177.4M568.5 176.8L566.5 179.3M570.1 181.8L573.4 182.5M570.1 181.8L568.4 184.1M560.4 163.3L557.2 166M560.4 163.3L560.7 159.8M556.5 161.1L553.6 163.4M556.5 161.1L556.6 158M552.7 158.9L550 160.8M552.7 158.9L552.6 156.2M549.1 187.7L553.3 187.4M549.1 187.7L547 190.5M551.3 192.1L555 192.1M551.3 192.1L549.5 194.7M553.4 196.6L556.7 196.7M553.4 196.6L552 199M541.9 180.8L539.3 184M541.9 180.8L541.6 177.4M537.9 179.4L535.6 182.2M537.9 179.4L537.5 176.4M534 178.1L531.8 180.4M534 178.1L533.5 175.5M536.2 203L540.3 202.3M536.2 203L534.3 205.9M538.6 207L542.3 206.5M538.6 207L537.1 209.7M541 211L544.3 210.8M541 211L539.8 213.5M528.6 197.4L526.6 201.1M528.6 197.4L527.9 194.1M524.7 196.7L522.8 199.9M524.7 196.7L523.9 193.8M520.8 196L519 198.7M520.8 196L520 193.5M17.7 591.2L15.7 580.7M17.7 591.2L23.4 600.2M23.3 588.9L21.1 578.6M23.3 588.9L29.2 597.5M28.8 586.4L26.4 576.5M28.8 586.4L34.9 594.7M34.2 583.8L31.6 574.1M34.2 583.8L40.4 591.7M39.5 581L36.6 571.6M39.5 581L45.8 588.5M44.6 578.1L41.6 569M44.6 578.1L51.1 585.2M49.7 575.1L46.5 566.3M49.7 575.1L56.2 581.8M54.6 571.9L51.2 563.3M54.6 571.9L61.2 578.1M59.4 568.5L55.9 560.3M59.4 568.5L66.1 574.4M64.1 565L60.5 557M64.1 565L70.9 570.5M68.7 561.3L64.9 553.7M68.7 561.3L75.5 566.4M73.1 557.5L69.3 550.1M73.1 557.5L80 562.2M77.5 553.5L73.5 546.5M77.5 553.5L84.3 557.9M81.7 549.4L77.7 542.6M81.7 549.4L88.5 553.4M24.1 581.2L20 579.8M24.1 581.2L27 579M23.4 575.4L19.8 573.9M23.4 575.4L25.9 573.2M22.8 569.5L19.7 568M22.8 569.5L24.9 567.4M29 592.4L32.9 590.8M29 592.4L27.9 595.7M32.4 595.9L35.9 594.6M32.4 595.9L31.6 598.9M35.9 599.4L39 598.5M35.9 599.4L35.3 602.2M39.2 574L35 572.9M39.2 574L41.9 571.6M38.2 568.5L34.5 567.4M38.2 568.5L40.5 566.2M37.2 563L34 561.8M37.2 563L39.1 560.8M44.8 584.1L48.4 582M44.8 584.1L44 587.4M48.4 587L51.7 585.3M48.4 587L47.8 590.1M52 589.9L55 588.6M52 589.9L51.7 592.7M54.3 564.9L50.1 564.3M54.3 564.9L56.8 562.5M52.9 559.8L49.2 559.1M52.9 559.8L55.1 557.5M51.5 554.8L48.3 553.9M51.5 554.8L53.4 552.5M60.4 573.8L63.7 571.2M60.4 573.8L59.9 577.2M64.1 576.1L67.1 574M64.1 576.1L63.9 579.2M67.9 578.5L70.6 576.8M67.9 578.5L67.8 581.2M68.3 554.4L64.1 554.2M68.3 554.4L70.7 551.9M66.7 549.7L63 549.4M66.7 549.7L68.7 547.3M65 545.1L61.8 544.6M65 545.1L66.7 542.8M74.8 562L77.7 559.1M74.8 562L74.7 565.4M78.6 563.8L81.2 561.3M78.6 563.8L78.7 566.8M82.4 565.5L84.8 563.5M82.4 565.5L82.6 568.2M79.1 544.6L75 544.8M79.1 544.6L81.4 542.1M77.3 540.4L73.6 540.3M77.3 540.4L79.2 537.9M75.5 536.1L72.3 535.8M75.5 536.1L77.1 533.8M85.8 551.3L88.3 548M85.8 551.3L86 554.7M89.5 552.6L91.8 549.8M89.5 552.6L89.9 555.6M93.3 553.9L95.4 551.5M93.3 553.9L93.7 556.5M625.6 594.4L619.6 603.2M625.6 594.4L628 584M619.8 591.7L613.6 600.2M619.8 591.7L622.4 581.6M614.2 589L607.8 597M614.2 589L617 579.1M608.7 586L602.2 593.6M608.7 586L611.8 576.5M603.4 582.9L596.7 590.1M603.4 582.9L606.7 573.7M598.3 579.7L591.5 586.5M598.3 579.7L601.7 570.8M593.3 576.3L586.4 582.6M593.3 576.3L596.9 567.7M588.5 572.8L581.4 578.7M588.5 572.8L592.3 564.4M583.8 569.1L576.7 574.5M583.8 569.1L587.8 561.1M579.3 565.2L572.2 570.3M579.3 565.2L583.4 557.6M575 561.2L567.8 565.8M575 561.2L579.2 553.9M570.8 557.1L563.6 561.3M570.8 557.1L575.2 550.1M566.8 552.8L559.6 556.5M566.8 552.8L571.3 546.1M562.9 548.3L555.8 551.7M562.9 548.3L567.5 541.9M613.5 596.1L615 600.2M613.5 596.1L609.9 595.4M609.4 600.4L610.6 604.1M609.4 600.4L606.2 599.9M605.4 604.7L606.3 608M605.4 604.7L602.5 604.5M618.8 585.1L615 583.2M618.8 585.1L622 583.8M619.2 580.2L616 578.4M619.2 580.2L622.1 578.9M619.6 575.3L616.9 573.5M619.6 575.3L622.1 574M597.4 586.7L598.5 590.8M597.4 586.7L594 585.4M593.1 590.2L593.9 594M593.1 590.2L590 589.3M588.9 593.8L589.4 597.2M588.9 593.8L586 593.2M603.4 576.8L599.8 574.7M603.4 576.8L606.7 575.9M604.2 572.2L601.1 570.2M604.2 572.2L607.1 571.2M604.9 567.6L602.3 565.7M604.9 567.6L607.5 566.5M581.9 575.2L582.6 579.4M581.9 575.2L578.8 573.4M577.4 578L577.9 581.8M577.4 578L574.6 576.6M573 580.8L573.2 584.2M573 580.8L570.4 579.8M588.5 566.7L585.1 564.3M588.5 566.7L591.9 566.1M589.6 562.4L586.7 560.2M589.6 562.4L592.6 561.7M590.7 558.1L588.3 556M590.7 558.1L593.3 557.3M568.1 562.2L568.3 566.4M568.1 562.2L565.3 560M563.6 564.3L563.6 568M563.6 564.3L561 562.4M559.1 566.3L558.9 569.6M559.1 566.3L556.7 564.9M575.1 555.1L571.9 552.5M575.1 555.1L578.5 554.8M576.5 551.1L573.8 548.7M576.5 551.1L579.5 550.8M577.9 547.2L575.6 545M577.9 547.2L580.5 546.7M558 550.5L557.7 554.6M558 550.5L555.6 548M553.5 551.9L553.2 555.6M553.5 551.9L551.3 549.8M549.1 553.3L548.6 556.6M549.1 553.3L547 551.6M565.2 544.4L562.1 541.7M565.2 544.4L568.6 544.5M566.8 540.8L564.2 538.3M566.8 540.8L569.8 540.7M568.4 537.2L566.2 534.9M568.4 537.2L571 537M19.6 914.5L18.4 903.9M19.6 914.5L24.7 923.9M27.5 911.9L26 901.5M27.5 911.9L32.8 920.9M35.2 909L33.4 899M35.2 909L40.7 917.7M42.6 906L40.6 896.2M42.6 906L48.3 914.2M49.8 902.8L47.6 893.2M49.8 902.8L55.7 910.6M56.8 899.4L54.3 890.1M56.8 899.4L62.8 906.8M63.5 895.7L60.8 886.8M63.5 895.7L69.7 902.8M70 891.9L67 883.3M70 891.9L76.4 898.5M76.2 887.9L73.1 879.6M76.2 887.9L82.8 894.1M82.3 883.8L78.9 875.7M82.3 883.8L88.9 889.4M88 879.4L84.5 871.6M88 879.4L94.8 884.6M93.6 874.8L89.8 867.4M93.6 874.8L100.4 879.6M98.9 870L95 862.9M98.9 870L105.7 874.4M104 865L99.9 858.3M104 865L110.8 868.9M29.3 904.1L25.3 902.4M29.3 904.1L32.4 902.1M29.1 898.2L25.6 896.5M29.1 898.2L31.7 896.2M28.8 892.4L25.8 890.6M28.8 892.4L31 890.4M33.5 915.6L37.5 914.2M33.5 915.6L32.2 918.8M36.7 919.3L40.3 918.3M36.7 919.3L35.7 922.3M39.9 923L43.1 922.3M39.9 923L39.2 925.7M50.3 895.6L46.2 894.3M50.3 895.6L53.1 893.4M49.6 890L46 888.7M49.6 890L52.1 887.9M48.9 884.5L45.8 883.1M48.9 884.5L51 882.5M55.2 906L59 904.1M55.2 906L54.2 909.3M58.7 909.1L62.1 907.6M58.7 909.1L57.9 912.1M62.1 912.3L65.2 911.1M62.1 912.3L61.7 915M70.4 884.7L66.2 883.9M70.4 884.7L73 882.4M69.2 879.6L65.5 878.7M69.2 879.6L71.5 877.4M68.1 874.5L64.9 873.5M68.1 874.5L70 872.4M76.1 893.9L79.5 891.5M76.1 893.9L75.5 897.2M79.7 896.4L82.8 894.4M79.7 896.4L79.3 899.4M83.4 898.9L86.2 897.3M83.4 898.9L83.2 901.6M88.2 872.1L84 871.9M88.2 872.1L90.7 869.6M86.7 867.4L82.9 867M86.7 867.4L88.8 865.1M85.1 862.8L81.9 862.2M85.1 862.8L86.8 860.5M94.6 879.9L97.5 877M94.6 879.9L94.4 883.3M98.3 881.7L101 879.2M98.3 881.7L98.3 884.7M102.1 883.5L104.5 881.5M102.1 883.5L102.2 886.2M101.3 860.4L97.1 860.5M101.3 860.4L103.6 857.8M99.5 856.1L95.7 856.1M99.5 856.1L101.4 853.6M97.6 851.8L94.4 851.6M97.6 851.8L99.1 849.5M108 867L110.4 863.7M108 867L108.2 870.3M111.8 868.2L114 865.4M111.8 868.2L112.1 871.2M115.5 869.5L117.6 867.1M115.5 869.5L116 872.1M621.6 910.1L616.1 919.2M621.6 910.1L623.4 899.6M614.6 907.4L608.9 916.1M614.6 907.4L616.7 897.1M607.8 904.5L601.9 912.8M607.8 904.5L610.1 894.5M601.2 901.4L595.2 909.4M601.2 901.4L603.7 891.7M594.9 898.2L588.7 905.8M594.9 898.2L597.5 888.8M588.7 894.9L582.3 902.1M588.7 894.9L591.5 885.7M582.7 891.4L576.2 898.2M582.7 891.4L585.8 882.5M576.9 887.7L570.4 894.1M576.9 887.7L580.2 879.2M571.4 883.9L564.7 889.9M571.4 883.9L574.8 875.7M566 880L559.3 885.5M566 880L569.6 872M560.9 875.9L554.1 881M560.9 875.9L564.6 868.2M555.9 871.6L549.1 876.3M555.9 871.6L559.8 864.3M551.2 867.2L544.3 871.5M551.2 867.2L555.2 860.2M546.7 862.7L539.8 866.5M546.7 862.7L550.8 855.9M608.2 912L610 915.9M608.2 912L604.6 911.4M604.5 916.5L605.9 920.1M604.5 916.5L601.2 916.2M600.7 921L601.7 924.3M600.7 921L597.7 920.9M612.9 900.7L609.1 899M612.9 900.7L616.1 899.2M613.1 895.8L609.8 894.1M613.1 895.8L615.9 894.3M613.3 890.9L610.4 889.2M613.3 890.9L615.6 889.4M588.9 902.3L590.3 906.3M588.9 902.3L585.5 901.2M584.9 906.1L586 909.8M584.9 906.1L581.7 905.4M580.9 910L581.6 913.3M580.9 910L578 909.5M594.3 892.1L590.6 890.2M594.3 892.1L597.6 890.9M594.8 887.4L591.5 885.6M594.8 887.4L597.6 886.2M595.2 882.8L592.5 881M595.2 882.8L597.7 881.5M570.4 890.5L571.3 894.6M570.4 890.5L567.2 889M566.2 893.6L566.8 897.3M566.2 893.6L563.2 892.4M561.9 896.7L562.3 900M561.9 896.7L559.2 895.9M576.4 881.5L572.8 879.4M576.4 881.5L579.7 880.7M577.2 877.2L574.1 875.2M577.2 877.2L580.1 876.3M578 872.8L575.4 870.9M578 872.8L580.5 871.9M553.9 877.2L554.4 881.4M553.9 877.2L551 875.2M549.6 879.6L549.8 883.3M549.6 879.6L546.9 877.9M545.3 881.9L545.3 885.2M545.3 881.9L542.8 880.6M560.4 869.5L557 867.2M560.4 869.5L563.8 869.1M561.5 865.5L558.6 863.3M561.5 865.5L564.5 865M562.6 861.5L560.2 859.5M562.6 861.5L565.2 860.9M541.9 865.2L541.9 869.3M541.9 865.2L539.3 862.8M537.6 866.9L537.4 870.6M537.6 866.9L535.2 864.9M533.2 868.6L532.9 871.9M533.2 868.6L531 867M548.7 858.6L545.4 856.1M548.7 858.6L552 858.5M550 854.9L547.2 852.6M550 854.9L553 854.6M551.4 851.2L549.1 849M551.4 851.2L554 850.8"></path><circle class="pine-berry" cx="85.5" cy="155" r="1.8"></circle><circle class="pine-berry" cx="549.6" cy="157.2" r="1.8"></circle><circle class="pine-berry" cx="70.9" cy="580.3" r="1.8"></circle><circle class="pine-berry" cx="591.6" cy="554.7" r="1.8"></circle><circle class="pine-berry" cx="86.3" cy="900.9" r="1.8"></circle><circle class="pine-berry" cx="578.6" cy="869.4" r="1.8"></circle></g>
          <g class="poster-baubles" stroke="#f6d876" stroke-width="2">
            <g class="poster-ornament" transform="translate(154 0)"><circle class="ornament-hit-area" cx="0" cy="48" r="35"/><g class="ornament-swing"><path class="ornament-thread" d="M0 0v28"/><path class="ornament-loop" d="M-3 28v-3a3 3 0 0 1 6 0v3"/><path class="ornament-cap" d="m-5 29 5-3 5 3-2 5h-6z"/><g class="ornament-medallion" transform="translate(0 48)"><circle class="ornament-body" r="18" fill="url(#baubleRed)"/><circle class="ornament-engraving" r="13.5"/><path class="ornament-shine" d="M-8-8c-3 4-4 8-4 12"/></g></g></g>
            <g class="poster-ornament" transform="translate(493 0)"><circle class="ornament-hit-area" cx="0" cy="52" r="35"/><g class="ornament-swing"><path class="ornament-thread" d="M0 0v32"/><path class="ornament-loop" d="M-3 32v-3a3 3 0 0 1 6 0v3"/><path class="ornament-cap" d="m-5 33 5-3 5 3-2 5h-6z"/><g class="ornament-medallion" transform="translate(0 52)"><circle class="ornament-body" r="17" fill="url(#baubleGold)"/><circle class="ornament-engraving" r="12.5"/><path class="ornament-shine" d="M-7-8c-3 4-4 8-4 12"/></g></g></g>
            <g class="poster-ornament" transform="translate(16 215)"><circle class="ornament-hit-area" cx="4" cy="43" r="32"/><g class="ornament-swing"><path class="ornament-thread" d="M4 0v27"/><path class="ornament-loop" d="M1 27v-3a3 3 0 0 1 6 0v3"/><path class="ornament-cap" d="m-1 28 5-3 5 3-2 5H1z"/><g class="ornament-medallion" transform="translate(4 43)"><circle class="ornament-body" r="13" fill="url(#baubleGold)"/><circle class="ornament-engraving" r="9"/><path class="ornament-shine" d="M-5-6c-2 3-3 6-2 9"/></g></g></g>
            <g class="poster-ornament" transform="translate(628 249)"><circle class="ornament-hit-area" cx="2" cy="45" r="35"/><g class="ornament-swing"><path class="ornament-thread" d="M2 0v25"/><path class="ornament-loop" d="M-1 25v-3a3 3 0 0 1 6 0v3"/><path class="ornament-cap" d="m-3 26 5-3 5 3-2 5H-1z"/><g class="ornament-medallion" transform="translate(2 45)"><circle class="ornament-body" r="17" fill="url(#baubleRed)"/><circle class="ornament-engraving" r="12.5"/><path class="ornament-shine" d="M-7-8c-3 4-4 8-4 12"/></g></g></g>
            <g class="poster-ornament" transform="translate(13 660)"><circle class="ornament-hit-area" cx="4" cy="50" r="35"/><g class="ornament-swing"><path class="ornament-thread" d="M4 0v30"/><path class="ornament-loop" d="M1 30v-3a3 3 0 0 1 6 0v3"/><path class="ornament-cap" d="m-1 31 5-3 5 3-2 5H1z"/><g class="ornament-medallion" transform="translate(4 50)"><circle class="ornament-body" r="17" fill="url(#baubleRed)"/><circle class="ornament-engraving" r="12.5"/><path class="ornament-shine" d="M-7-8c-3 4-4 8-4 12"/></g></g></g>
            <g class="poster-ornament" transform="translate(632 716)"><circle class="ornament-hit-area" cx="-2" cy="42" r="32"/><g class="ornament-swing"><path class="ornament-thread" d="M-2 0v24"/><path class="ornament-loop" d="M-5 24v-3a3 3 0 0 1 6 0v3"/><path class="ornament-cap" d="m-7 25 5-3 5 3-2 5H-5z"/><g class="ornament-medallion" transform="translate(-2 42)"><circle class="ornament-body" r="14" fill="url(#baubleGold)"/><circle class="ornament-engraving" r="10"/><path class="ornament-shine" d="M-5-6c-2 3-3 6-2 9"/></g></g></g>
            <g class="poster-ornament poster-ornament-bottom" transform="translate(166 1038)"><circle class="ornament-hit-area" cx="0" cy="-54" r="34"/><g class="ornament-swing"><path class="ornament-thread" d="M0 -118v38"/><path class="ornament-loop" d="M-3 -80v-3a3 3 0 0 1 6 0v3"/><path class="ornament-cap" d="m-5-77 5-4 5 4-2 6H-3z"/><circle class="ornament-body" cx="0" cy="-55" r="16" fill="url(#baubleGold)"/><circle class="ornament-engraving" cx="0" cy="-55" r="11.5"/><path class="ornament-shine" d="M-6-63c-3 4-4 8-3 12"/></g></g>
            <g class="poster-ornament poster-ornament-bottom" transform="translate(470 1038)"><circle class="ornament-hit-area" cx="0" cy="-54" r="34"/><g class="ornament-swing"><path class="ornament-thread" d="M0 -118v38"/><path class="ornament-loop" d="M-3 -80v-3a3 3 0 0 1 6 0v3"/><path class="ornament-cap" d="m-5-77 5-4 5 4-2 6H-3z"/><circle class="ornament-body" cx="0" cy="-55" r="16" fill="url(#baubleGarnet)"/><circle class="ornament-engraving" cx="0" cy="-55" r="11.5"/><path class="ornament-shine" d="M-6-63c-3 4-4 8-3 12"/></g></g>
          </g>
          <g class="poster-bell" transform="translate(25 145)" aria-hidden="true"><circle class="bell-hit-area" cx="20" cy="28" r="48" fill="transparent"/><g class="bell-swing"><path class="bell-cord" d="M20 0v11"/><path class="bell-loop" d="M16 13a4 4 0 0 1 8 0v3h-8z"/><path class="bell-body" d="M20 16c-2 8-9 11-12 20l-3 7h30l-3-7c-3-9-10-12-12-20z"/><path class="bell-shine" d="M12 34c2-6 5-8 6-12"/><path class="bell-rim" d="M4 43h32"/><path class="bell-clapper" d="M17 44a3 3 0 0 0 6 0"/><path class="bell-sparkle" d="m1 23 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g></g>
          <g class="poster-bell" transform="translate(600 145)" aria-hidden="true"><circle class="bell-hit-area" cx="20" cy="28" r="48" fill="transparent"/><g class="bell-swing"><path class="bell-cord" d="M20 0v11"/><path class="bell-loop" d="M16 13a4 4 0 0 1 8 0v3h-8z"/><path class="bell-body" d="M20 16c-2 8-9 11-12 20l-3 7h30l-3-7c-3-9-10-12-12-20z"/><path class="bell-shine" d="M12 34c2-6 5-8 6-12"/><path class="bell-rim" d="M4 43h32"/><path class="bell-clapper" d="M17 44a3 3 0 0 0 6 0"/><path class="bell-sparkle" d="m39 23 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g></g>
          <g class="poster-stars" fill="#ffcf28"><g class="poster-star"><circle class="star-hit-area" cx="218" cy="54" r="27" fill="transparent"/><path class="star-swing" d="m214 26 8 18 20 1-15 12 5 19-18-11-17 11 5-19-15-12 20-1z"/></g><g class="poster-star"><circle class="star-hit-area" cx="82" cy="176" r="24" fill="transparent"/><path class="star-swing" d="m75 155 7 15 17 1-13 10 4 17-15-9-15 9 4-17-13-10 17-1z"/></g><g class="poster-star"><circle class="star-hit-area" cx="590" cy="442" r="24" fill="transparent"/><path class="star-swing" d="m575 420 6 14 16 1-12 9 4 15-14-8-13 8 3-15-12-9 16-1z"/></g><g class="poster-star"><circle class="star-hit-area" cx="80" cy="658" r="24" fill="transparent"/><path class="star-swing" d="m73 642 7 15 17 1-13 10 4 17-15-9-15 9 4-17-13-10 17-1z"/></g><g class="poster-star"><circle class="star-hit-area" cx="580" cy="914" r="24" fill="transparent"/><path class="star-swing" d="m565 892 6 14 16 1-12 9 4 15-14-8-13 8 3-15-12-9 16-1z"/></g></g>
          <g class="poster-snowflakes" stroke="#f5c536" stroke-width="3" stroke-linecap="round">
            <g class="poster-snowflake"><path d="M296 28v54m-23-40 46 27m0-27-46 27m15-39 8 9 8-9m-31 32 12-1-1 12m37-11-12-1 1 12"/></g>
            <g class="poster-snowflake"><path d="M28 365v43m-18-32 36 21m0-21-36 21m12-31 6 7 6-7m-24 26 9-1-1 9m28-9-9-1 1 9"/></g>
            <g class="poster-snowflake"><path d="M618 574v46m-20-35 40 23m0-23-40 23m15-33 6 7 6-7m-26 28 10-1-1 10m31-10-10-1 1 10"/></g>
            <g class="poster-snowflake"><path d="M351 1012v42m-18-31 36 21m0-21-36 21m13-30 5 6 6-6m-24 25 9-1-1 9m28-9-9-1 1 9"/></g>
          </g>
        </svg>
        <div class="opening-copy">
          <h1><span class="script-title">{{ config.cover.titleMerry }}</span><br /><span class="poster-title poster-title-large">{{ config.cover.titleChristmas }}</span><br /><span class="script-title script-party">{{ config.cover.titleDate }}</span></h1>
          <div class="poster-date">
            <span class="cover-date-month">{{ dateDisplay.day }}<sup>{{ dateDisplay.ordinal }}</sup> {{ dateDisplay.monthEnglish }}</span>
            <span aria-hidden="true">・</span>
            <span>{{ dateDisplay.year }}</span>
            <button class="cover-music-toggle" type="button" :aria-label="musicPlaying ? config.ui.musicPause : config.ui.musicPlay" :title="musicPlaying ? config.ui.musicPause : config.ui.musicPlay" :aria-pressed="musicPlaying" @click="toggleMusic"><span aria-hidden="true">♫</span></button>
          </div>
          <p class="opening-sub"><span v-for="(line, index) in config.cover.intro" :key="index" class="opening-intro-line">{{ text(line) }}</span></p>
          <div class="poster-activities" role="list" :aria-label="config.ui.itineraryNavLabel">
            <span v-for="stage in config.itinerary" :key="stage.key" class="cover-itinerary-label" role="listitem">{{ text(stage.navigationLabel) }}</span>
          </div>
          <div class="poster-divider"><span>✦</span></div>
          <button class="button button-gold" id="open-envelope" type="button">{{ text(config.cover.openEnvelope) }} <span class="invitation-seal" aria-hidden="true"><svg viewBox="0 0 36 36" focusable="false"><circle class="seal-rim" cx="18" cy="18" r="16"/><circle class="seal-inner-rim" cx="18" cy="18" r="13.2"/><path class="seal-letter" d="M13 18V9.5h10V18M15.5 12.5h5M15.5 15h4"/><path class="seal-envelope" d="M8.5 17.5 18 24l9.5-6.5v9h-19zM8.5 17.5l9.5 6.2 9.5-6.2"/><path class="seal-unfold" d="M18 20v-8m-3 3 3-3 3 3"/><path class="seal-glint" d="m8.7 10 .7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7z"/></svg></span></button>
          <div class="cover-invitation">
        <button class="envelope" id="envelope" type="button" :aria-label="text(config.cover.envelopeAria)">
          <span class="env-glow"></span><span class="env-back"></span><span class="env-letter"><span>{{ text(config.cover.letterTo) }}</span><b>{{ text(config.cover.letterLines[0]) }}<br />{{ text(config.cover.letterLines[1]) }}</b><small>{{ text(config.cover.letterFrom) }}</small></span><span class="env-flap"></span><span class="env-front"></span><span class="env-seal">♡</span><span class="env-spark env-spark-a">✦</span><span class="env-spark env-spark-b">✧</span><span class="env-spark env-spark-c">✦</span><span class="env-spark env-spark-d">✧</span>
        </button>
          </div>
        </div>

        <span class="scene-count">{{ pageNumber(pageIndex('cover')) }} <i>／</i> {{ pageNumber(config.navigation.pages.length - 1) }}</span>
      </section>

      <section v-if="currentPage === pageIndex('confession')" class="confession scene page-step" id="confession" :data-page="pageIndex('confession')" :class="{ 'is-active': currentPage === pageIndex('confession') }" :aria-label="text(config.confession.ariaLabel)" :aria-hidden="currentPage !== pageIndex('confession')">
        <svg class="confession-lisianthus" viewBox="0 0 180 220" role="button" tabindex="0" focusable="true" :aria-label="text(config.confession.flowerPetalAria)" @click.stop="scatterFlowerPetals" @keydown.enter.prevent="scatterFlowerPetals" @keydown.space.prevent="scatterFlowerPetals">
          <rect width="180" height="220" fill="transparent" pointer-events="all" />
          <defs>
            <linearGradient id="lisianthus-petal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fffef5"/><stop offset=".5" stop-color="#f4f6e7"/><stop offset="1" stop-color="#d9e6c7"/></linearGradient>
            <radialGradient id="lisianthus-cup"><stop stop-color="#fffdf2"/><stop offset=".6" stop-color="#edf3d9"/><stop offset="1" stop-color="#cbdcac"/></radialGradient>
            <linearGradient id="lisianthus-inner" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fffff4"/><stop offset=".55" stop-color="#eef3d4"/><stop offset="1" stop-color="#bed39d"/></linearGradient>
            <linearGradient id="lisianthus-leaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a9bdaf"/><stop offset="1" stop-color="#597b72"/></linearGradient>
          </defs>
          <path class="lisianthus-stem" d="M91 117C92 145 83 177 91 216"/>
          <path class="lisianthus-leaf" d="M88 171C68 153 48 155 42 169c13 12 31 16 47 9M91 185c15-19 35-22 46-14-9 14-25 21-46 20M88 151c-8-12-21-15-28-12 5 10 15 15 28 16"/>
          <path class="lisianthus-leaf-vein" d="M87 176c-11-6-22-8-33-8m40 17c12-8 22-11 34-12m-40-21c-8-5-15-9-22-10"/>
          <path class="lisianthus-sepal" d="M72 112q18 22 20 25 3-11 20-25l-17 12z"/>
          <path class="lisianthus-petal petal-back-left" d="M90 111C55 117 28 96 31 72c2-20 18-32 36-29 13 2 19 13 23 27 3 13 4 27 0 41z"/>
          <path class="lisianthus-petal petal-back-right" d="M91 111c33 8 61-12 64-36 3-20-12-34-30-35-16-1-27 12-31 29-4 14-6 30-3 42z"/>
          <path class="lisianthus-petal petal-top" d="M62 58C54 36 68 22 81 29c8-12 21-13 29-2 13-8 29 6 21 24-7 19-18 30-39 45-17-14-24-22-30-38z"/>
          <path class="lisianthus-petal petal-top-mobile" d="M62 66C58 50 65 32 79 27c12-6 27-7 40-1 14 6 19 22 13 38-7 16-22 28-40 33-17-7-26-18-30-31z"/>
          <path class="lisianthus-rim" d="M35 75c-1-12 6-20 16-23 7-2 12-1 17 2m61-8c11-4 21 5 22 17m-83-29c4-7 10-9 16-5 6-8 16-11 25-2 7-4 16 0 20 6"/>
          <path class="lisianthus-petal petal-front-left" d="M92 113C69 118 47 110 43 92c-4-17 8-31 22-29 10 1 18 11 27 23 8 12 8 20 0 27z"/>
          <path class="lisianthus-petal petal-front-right" d="M91 114c23 6 44-4 47-21 3-15-6-30-21-31-12 0-20 12-26 25-5 12-6 20 0 27z"/>
          <path class="lisianthus-petal petal-inner-left" d="M91 109c-15 1-29-6-32-18-3-11 3-21 12-22 11-1 18 13 20 25 2 8 2 11 0 15z"/>
          <path class="lisianthus-petal petal-inner-right" d="M91 109c15 1 28-7 31-18 3-11-3-21-12-22-11-1-17 13-19 25-2 8-2 11 0 15z"/>
          <path class="lisianthus-petal petal-ring-left" d="M92 106c-16 3-29-5-29-17 0-10 8-17 18-16 8 1 12 8 14 15-8-4-14-3-18 2-4 5 2 12 15 16z"/>
          <path class="lisianthus-petal petal-ring-right" d="M90 105c16 3 29-5 29-17 0-10-8-17-18-16-8 1-12 8-14 15 8-4 14-3 18 2 4 5-2 12-15 16z"/>
          <path class="lisianthus-petal petal-cup" d="M64 98c5-9 14-13 27-10 13-4 22 1 28 10-8 14-18 24-28 24-11 0-22-10-27-24z"/>
          <path class="lisianthus-petal petal-inner-curl" d="M77 98c1-11 7-17 14-17 8 0 14 6 15 17-4 8-9 12-15 12s-11-4-14-12z"/>
          <path class="lisianthus-petal petal-center-left" d="M91 101c-10 1-16-3-17-9-1-7 6-11 12-9 5 2 8 6 8 11-6-4-11-2-11 2 0 3 3 5 8 5z"/>
          <path class="lisianthus-petal petal-center-right" d="M91 101c10 1 16-3 17-9 1-7-6-11-12-9-5 2-8 6-8 11 6-4 11-2 11 2 0 3-3 5-8 5z"/>
          <path class="lisianthus-fold" d="M66 48c7 17 16 27 26 39m35-40c-9 17-20 28-35 40M55 87c12 6 21 13 32 25m41-25c-12 7-21 16-34 26M68 76c4 10 10 18 17 22m30-22c-4 10-10 18-17 22"/>
          <path class="lisianthus-soft-rim" d="M51 94c8 11 22 17 39 18m41-18c-9 11-22 17-39 18M81 84c3-5 7-7 11-7s8 2 11 7"/>
          <path class="lisianthus-spiral" d="M79 95c3-7 9-10 15-8 7 2 8 8 4 12-3 3-9 3-12 0-3-3-1-7 3-8"/>
        </svg>
        <span v-for="petal in flowerPetals" :key="petal.id" class="lisianthus-falling-petal" :style="{ left: petal.x + 'px', top: petal.y + 'px', '--fall-x': petal.dx + 'px', '--fall-y': petal.dy + 'px', '--sway-x': petal.sway + 'px', '--fall-rotate': petal.rotate + 'deg', '--fall-delay': petal.delay + 'ms', '--petal-size': petal.size + 'px' }" aria-hidden="true"></span>
        <div class="confession-inner">
          <p class="eyebrow">{{ text(config.confession.credit) }}</p>
          <p class="confession-name">{{ text(config.confession.salutation) }}</p>
          <h2>{{ text(config.confession.title[0]) }}<br /><em>{{ text(config.confession.title[1]) }}</em></h2>
          <p class="confession-copy"><template v-for="(line, index) in config.confession.copy" :key="index">{{ text(line) }}<br v-if="index < config.confession.copy.length - 1" /></template></p>
          <div class="confession-seal" aria-hidden="true">{{ text(config.confession.seal) }}</div>
          <div class="step-navigation"><button class="step-back" :data-go="previousPage('confession')" type="button">{{ config.ui.previous }}</button><span>{{ pageNumber(pageIndex('confession')) }} / {{ pageNumber(config.navigation.pages.length - 1) }}</span><button class="step-next" :data-go="nextPage('confession')" type="button">{{ config.ui.nextPrefix }}{{ pageLabel(nextPage('confession')) }} <span>{{ config.ui.nextArrow }}</span></button></div>
        </div>
      </section>

      <section v-if="currentPage === pageIndex('countdown')" class="date-scene scene page-step" id="date-scene" :data-page="pageIndex('countdown')" :data-day="dateDisplay.day" :class="{ 'is-active': currentPage === pageIndex('countdown') }" :aria-hidden="currentPage !== pageIndex('countdown')">
        <div class="date-heading"><p class="eyebrow">{{ text(config.countdown.eyebrow) }}</p><h2>{{ text(config.countdown.title[0]) }}<br /><span>{{ text(config.countdown.title[1]) }}</span></h2>
          <div class="countdown" :aria-label="config.countdown.ariaLabel"><div><b id="days">--</b><span>{{ config.ui.dateUnits.days }}</span></div><i>:</i><div><b id="hours">--</b><span>{{ config.ui.dateUnits.hours }}</span></div><i>:</i><div><b id="minutes">--</b><span>{{ config.ui.dateUnits.minutes }}</span></div><i>:</i><div><b id="seconds">--</b><span>{{ config.ui.dateUnits.seconds }}</span></div></div>
          <p class="date-stamp">{{ dateDisplay.year }} 年 {{ dateDisplay.monthNumber }} 月 {{ dateDisplay.day }} 日 <span>{{ dateDisplay.weekday }}</span></p>
        </div>
        <div class="ticket-wrap" :class="{ 'is-admitted': ticketAdmitted, 'is-punching': ticketPunching }"><div class="ticket"><div class="ticket-top"><span>{{ text(config.countdown.ticketTopLeft) }}</span><span>{{ text(config.countdown.ticketTopRight) }}</span></div><div class="ticket-main"><span class="ticket-label">{{ text(config.countdown.ticketLabel) }}</span><button class="ticket-heart" type="button" :aria-label="text(ticketAdmitted ? config.countdown.ticketAdmittedAria : config.countdown.ticketPunchAria)" :aria-pressed="ticketAdmitted" @click="admitTicket"><span v-if="!ticketAdmitted" aria-hidden="true">♡</span><svg v-else class="ticket-approval-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><defs><linearGradient id="ticket-approval-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff6d7"/><stop offset=".55" stop-color="#f0d590"/><stop offset="1" stop-color="#c99b58"/></linearGradient></defs><path d="M9.5 20.5 16.8 27.3 30.5 12.8"/></svg></button><strong>{{ text(config.countdown.ticketTitle[0]) }}<br />{{ text(config.countdown.ticketTitle[1]) }}</strong><span class="ticket-date">{{ dateDisplay.ticket }}　・　{{ text(config.date.location) }}</span></div><div class="ticket-bottom"><span>{{ text(config.brand.musicCredit) }}</span><span class="ticket-code" :class="{ 'is-admitted': ticketAdmitted }" role="status" aria-live="polite">{{ ticketAdmitted ? text(config.countdown.ticketAdmittedLabel) : '♡　♡　♡' }}</span></div></div><div class="ticket-caption">{{ text(config.countdown.ticketCaption) }}</div></div>
        <div class="step-navigation"><button class="step-back" :data-go="previousPage('countdown')" type="button">{{ config.ui.previous }}</button><button class="step-next" :data-go="nextPage('countdown')" type="button">{{ config.ui.nextPrefix }}{{ pageLabel(nextPage('countdown')) }} <span>{{ config.ui.nextArrow }}</span></button></div>
      </section>

      <template v-for="item in config.itinerary" :key="item.key"><section v-if="currentPage === pageIndex(item.key)" class="reveal-scene scene page-step" :id="`${item.key}-page`" :data-page="pageIndex(item.key)" :class="{ 'is-active': currentPage === pageIndex(item.key) }" :aria-hidden="currentPage !== pageIndex(item.key)">
        <div v-if="item.art === 'museum'" class="museum-art" aria-hidden="true"><img :src="assetUrl('museum-art.svg')" alt="" /></div>
        <div v-else-if="item.art === 'dinner'" class="dinner-art" aria-hidden="true"><img :src="assetUrl('dinner-art.svg')" alt="" /></div>
        <div class="instruction-page">
          <p class="eyebrow">{{ text(item.eyebrow) }}</p><p class="instruction-kicker">{{ text(item.kicker) }}</p>
          <h2>{{ text(item.title[0]) }}<br /><span>{{ text(item.title[1]) }}</span></h2>
          <div class="instruction-rule">{{ item.art === 'gift' ? '♡' : '✦' }}</div>
          <p class="instruction-copy"><template v-for="(line, index) in item.copy" :key="index">{{ text(line) }}<br v-if="index < item.copy.length - 1" /></template></p>
          <address v-if="item.address">{{ text(item.address) }}</address>
          <p v-if="item.time" class="instruction-note">{{ text(config.ui.scheduleTimeLabel) }}：{{ text(item.time) }}</p>
          <a v-if="item.mapUrl" class="map-link" :href="item.mapUrl" target="_blank" rel="noreferrer">{{ text(item.mapLabel) }}</a>
          <p v-if="item.note" class="instruction-note">{{ text(item.note) }}</p>
          <div v-if="item.art === 'gift'" class="gift-surprise-stage" :class="{ 'has-residents': giftPhase === 'residents', 'is-unwrapping': giftPhase === 'santa', 'is-smoking': giftPhase === 'smoke' }">
            <div v-if="giftPhase === 'residents'" class="gift-residents">
              <button id="gift-residents-celebrate" class="gift-residents-button" :class="{ 'is-celebrating': residentsCelebrating }" type="button" :aria-label="text(config.ui.giftResidentsLabel)" @animationend="handleResidentsAnimationEnd">
                <img :src="assetUrl('bikini-bottom-residents.png')" alt="" />
                <img class="gift-cat" :src="assetUrl('orange-tabby-chibi.png')" alt="" />
                <span class="residents-confetti" aria-hidden="true">✦　✧　✦</span>
                <span v-for="(petal, index) in residentPetals" :key="index" class="resident-petal" :style="{ '--petal-x': petal.x + 'px', '--petal-y': petal.y + 'px', '--petal-fall-x': petal.fallX + 'px', '--petal-fall-y': petal.fallY + 'px', '--petal-rotate': petal.rotate + 'deg', '--petal-delay': petal.delay + 'ms', '--petal-color': petal.color }" aria-hidden="true"></span>
              </button>
            </div>
            <button v-if="giftPhase !== 'residents'" id="gift-reveal" class="gift-box-illustration" :class="{ 'is-open': giftPhase !== 'idle', 'is-vanishing': giftPhase === 'smoke' }" type="button" :aria-label="config.ui.giftRevealLabel" :aria-pressed="giftPhase !== 'idle'" :disabled="giftPhase !== 'idle'">
              <span class="gift-box-body"></span><span class="gift-box-lid"></span><span class="gift-box-ribbon"></span><span class="gift-box-bow"></span>
              <span class="gift-spark gift-spark-one" aria-hidden="true">✦</span><span class="gift-spark gift-spark-two" aria-hidden="true">✧</span><span class="gift-spark gift-spark-three" aria-hidden="true">✦</span>
            </button>
            <div v-if="giftPhase === 'smoke'" class="gift-smoke" aria-hidden="true" @animationend="handleSmokeAnimationEnd">
              <span v-for="index in 5" :key="`plume-${index}`" class="mist-plume"></span>
              <i v-for="index in 6" :key="`gleam-${index}`" class="mist-gleam"></i>
            </div>
          </div>
          <div v-if="item.art === 'gift' && giftPhase === 'smoke'" class="gift-mist-overlay" aria-hidden="true"></div>
          <div v-if="item.art === 'gift' && giftPhase === 'santa'" class="santa-sleigh-run" aria-hidden="true" @animationend="handleSantaAnimationEnd">
            <svg viewBox="0 0 520 210" role="presentation">
              <defs>
                <linearGradient id="sleighGold" x2="0" y2="1"><stop stop-color="#fff1b9"/><stop offset=".48" stop-color="#e8bc59"/><stop offset="1" stop-color="#ad6f2f"/></linearGradient>
                <linearGradient id="sleighRed" x2="0" y2="1"><stop stop-color="#e75c66"/><stop offset="1" stop-color="#92172f"/></linearGradient>
                <linearGradient id="reindeerCoat" x2="0" y2="1"><stop stop-color="#d9955f"/><stop offset=".55" stop-color="#ad6747"/><stop offset="1" stop-color="#754735"/></linearGradient>
                <linearGradient id="santaCoat" x2="0" y2="1"><stop stop-color="#f15e69"/><stop offset="1" stop-color="#b71d3d"/></linearGradient>
              </defs>
              <path class="sleigh-rein" d="M228 113C265 88 283 104 307 88M230 124C271 108 284 119 307 102M302 88C333 70 349 82 389 76M302 102C343 89 359 98 391 91"/>
              <g transform="translate(277 25) scale(.72)"><g class="sleigh-deer deer-back">
                <path class="deer-antlers" d="M39 56Q19 47 11 26 7 15 13 11q7-4 11 6l5 11Q27 13 37 15q9 2 5 13l-1 20zm39 8q20-9 28-30 4-11-2-15-7-4-11 6l-5 11q2-15-8-13-9 2-5 13l1 20z"/>
                <path class="deer-ear" d="M27 69Q4 47 1 62q1 19 29 23m69-16q23-22 26-7-1 19-29 23"/>
                <path class="deer-body" d="M38 126q26-20 52 0l9 39q-2 13-15 12l-13-3-10-10-8 10-20 1q-12-2-9-15z"/><path class="deer-belly" d="M47 134q17-11 34 0l5 28q-19 9-39 0z"/>
                <path class="deer-leg deer-leg-left" d="M39 153v20q0 5 9 4l5-4v-12m26-8v20q0 5 9 4l5-4v-12"/>
                <path class="deer-hat" d="M27 60Q28 30 52 22q28-9 47 14l12 26Q75 48 28 69z"/><path class="deer-hat-trim" d="M28 58q39-19 82 0l5 12Q73 52 27 73z"/><circle class="deer-hat-pom" cx="111" cy="62" r="10"/>
                <path class="deer-ear-inner" d="M11 64q11 7 20 18-18-2-20-18m103 0q-11 7-20 18 18-2 20-18"/>
                <ellipse class="deer-face" cx="67" cy="91" rx="54" ry="53"/><ellipse class="deer-muzzle" cx="67" cy="111" rx="40" ry="27"/>
                <ellipse class="deer-eye-white" cx="47" cy="85" rx="9" ry="12"/><ellipse class="deer-eye-white" cx="87" cy="85" rx="9" ry="12"/><ellipse class="deer-eye" cx="49" cy="87" rx="6" ry="9"/><ellipse class="deer-eye" cx="89" cy="87" rx="6" ry="9"/><circle class="deer-eye-glint" cx="51" cy="83" r="2.5"/><circle class="deer-eye-glint" cx="91" cy="83" r="2.5"/>
                <circle class="deer-cheek" cx="31" cy="108" r="7"/><circle class="deer-cheek" cx="103" cy="108" r="7"/><ellipse class="deer-nose deer-nose-rudolph" cx="67" cy="103" rx="16" ry="13"/><ellipse class="deer-nose-shine" cx="62" cy="99" rx="5" ry="3.5"/><path class="deer-smile" d="M54 117q2 11 13 11t14-11"/>
                <path class="deer-collar" d="M38 135q29 13 58 0l-3 12q-25 12-52 0z"/><circle class="deer-bell" cx="67" cy="145" r="5"/>
              </g></g>
              <g transform="translate(365 4) scale(.94)"><g class="sleigh-deer deer-front">
                <path class="deer-antlers" d="M39 56Q19 47 11 26 7 15 13 11q7-4 11 6l5 11Q27 13 37 15q9 2 5 13l-1 20zm39 8q20-9 28-30 4-11-2-15-7-4-11 6l-5 11q2-15-8-13-9 2-5 13l1 20z"/>
                <path class="deer-ear" d="M27 69Q4 47 1 62q1 19 29 23m69-16q23-22 26-7-1 19-29 23"/>
                <path class="deer-body" d="M38 126q26-20 52 0l9 39q-2 13-15 12l-13-3-10-10-8 10-20 1q-12-2-9-15z"/><path class="deer-belly" d="M47 134q17-11 34 0l5 28q-19 9-39 0z"/>
                <path class="deer-leg deer-leg-left" d="M39 153v20q0 5 9 4l5-4v-12m26-8v20q0 5 9 4l5-4v-12"/>
                <path class="deer-hat" d="M27 60Q28 30 52 22q28-9 47 14l12 26Q75 48 28 69z"/><path class="deer-hat-trim" d="M28 58q39-19 82 0l5 12Q73 52 27 73z"/><circle class="deer-hat-pom" cx="111" cy="62" r="10"/>
                <path class="deer-ear-inner" d="M11 64q11 7 20 18-18-2-20-18m103 0q-11 7-20 18 18-2 20-18"/>
                <ellipse class="deer-face" cx="67" cy="91" rx="54" ry="53"/><ellipse class="deer-muzzle" cx="67" cy="111" rx="40" ry="27"/>
                <ellipse class="deer-eye-white" cx="47" cy="85" rx="9" ry="12"/><ellipse class="deer-eye-white" cx="87" cy="85" rx="9" ry="12"/><ellipse class="deer-eye" cx="49" cy="87" rx="6" ry="9"/><ellipse class="deer-eye" cx="89" cy="87" rx="6" ry="9"/><circle class="deer-eye-glint" cx="51" cy="83" r="2.5"/><circle class="deer-eye-glint" cx="91" cy="83" r="2.5"/>
                <circle class="deer-cheek" cx="31" cy="108" r="7"/><circle class="deer-cheek" cx="103" cy="108" r="7"/><ellipse class="deer-nose deer-nose-rudolph" cx="67" cy="103" rx="18" ry="15"/><ellipse class="deer-nose-shine" cx="62" cy="98" rx="6" ry="4"/><path class="deer-smile" d="M54 117q2 11 13 11t14-11"/>
                <path class="deer-collar" d="M38 135q29 13 58 0l-3 12q-25 12-52 0z"/><circle class="deer-bell" cx="67" cy="145" r="5"/>
              </g></g>
              <g class="sleigh-carriage">
                <path class="sleigh-runner" d="M45 151q24 24 62 12h119q31 0 37 17H93q-42 0-52-20"/>
                <path class="sleigh-body" d="M58 111h166q-4 26-23 44H87q-20-14-29-44z"/>
                <path class="sleigh-trim" d="M62 116h157M86 153h116"/>
                <path class="sleigh-seat" d="M79 109V91q0-8 9-8h105q9 0 9 8v20"/>
                <path class="sleigh-scroll" d="M67 131q17-14 31 0t29 0m32 9q13-13 26 0"/>
                <circle class="sleigh-star" cx="126" cy="132" r="12"/><path class="sleigh-star-shape" d="m126 123 3 6 7 1-5 4 2 7-7-4-6 4 1-7-5-4 7-1z"/>
                <path class="sleigh-back" d="M202 111q9-18 24-22l10 5-4 23"/>
                <path class="sleigh-gift" d="M211 91h22v18h-22z"/><path class="sleigh-gift-ribbon" d="M220 91v18m-9-13h22m-13-5q-11-8-8-11 7-2 10 11 4-13 10-10 2 5-10 10"/>
              </g>
              <g transform="translate(132 -7) scale(.74)"><g class="santa-figure">
                <path class="santa-arm santa-arm-left" d="M48 143Q31 135 20 118"/><path class="santa-arm santa-arm-right" d="M124 143q18-8 28-25"/>
                <path class="santa-sleeve" d="M43 135q-15-3-24-17l-9 12q10 20 29 24z"/><path class="santa-sleeve" d="M129 135q15-3 24-17l9 12q-10 20-29 24z"/>
                <path class="santa-cuff" d="m14 126 12 8-7 12-12-8zm139 0-12 8 7 12 12-8z"/>
                <path class="santa-hand" d="M10 127Q-2 120 4 110q4-7 10-2-2-11 5-11 8 0 7 13l5 8-8 13z"/><path class="santa-hand" d="M157 127q12-7 6-17-4-7-10-2 2-11-5-11-8 0-7 13l-5 8 8 13z"/>
                <path class="santa-body" d="M38 132q47-23 96 0l13 52q-4 24-62 25-58-1-60-25z"/>
                <path class="santa-leg" d="M51 190h24v17H48q-9 0-8-7zM101 190h24l11 10q1 7-8 7h-27z"/><path class="santa-boot" d="M42 201h34v9H42q-7 0-7-5t7-4m61 0h31q7 0 7 5t-8 5h-30z"/>
                <path class="santa-belt" d="M35 175q62 17 124 0v13q-61 18-124 0z"/><rect class="santa-buckle" x="76" y="177" width="24" height="20" rx="4"/>
                <path class="santa-ear" d="M28 84Q8 77 10 95q3 13 22 10m108-21q20-7 18 11-3 13-22 10"/>
                <ellipse class="santa-face" cx="82" cy="91" rx="62" ry="57"/>
                <path class="santa-hat" d="M17 72Q30 24 63 13q41-18 77 10 23 17 29 51-26-29-75-30-43-1-77 28z"/>
                <path class="santa-hat-trim" d="M20 62q61-36 145 0l8 17Q96 42 14 82z"/><circle class="santa-hat-pom" cx="12" cy="80" r="17"/>
                <path class="santa-beard" d="M28 94q12 13 27 7 12-8 27 2 14-10 28-2 16 7 27-7 13 34-9 58-18 20-46 21-29-1-47-21Q15 128 28 94z"/>
                <path class="santa-brow" d="M44 69q13-8 25-1m27 0q13-7 25 1"/>
                <ellipse class="santa-eye" cx="53" cy="87" rx="8" ry="11"/><ellipse class="santa-eye" cx="111" cy="87" rx="8" ry="11"/><circle class="santa-eye-glint" cx="55" cy="83" r="2.6"/><circle class="santa-eye-glint" cx="113" cy="83" r="2.6"/>
                <circle class="santa-cheek" cx="34" cy="105" r="10"/><circle class="santa-cheek" cx="130" cy="105" r="10"/>
                <path class="santa-moustache" d="M80 109q-14-17-30-12-13 5-22-3-2 17 12 24 17 8 31-4l9-5m4 0q14-17 30-12 13 5 22-3 2 17-12 24-17 8-31-4z"/>
                <ellipse class="santa-nose" cx="82" cy="103" rx="13" ry="11"/><ellipse class="santa-nose-shine" cx="78" cy="99" rx="4" ry="2.5"/>
                <path class="santa-mouth" d="M72 124q10 8 20 0"/><path class="santa-beard-line" d="M81 139q-7 6-13 8m14-8q7 6 13 8"/>
              </g></g>
              <g class="sleigh-trail"><circle cx="27" cy="109" r="3"/><circle cx="13" cy="89" r="2.5"/><path d="m24 59 3 7 8 1-6 5 2 8-7-4-6 4 2-8-6-5 8-1z"/><path d="m258 62 2 5 6 1-5 3 1 6-5-3-5 3 1-6-5-3 6-1z"/><circle cx="247" cy="93" r="2.2"/></g>
            </svg>
          </div>
          <div class="step-navigation"><button class="step-back" :data-go="previousPage(item.key)" type="button">{{ config.ui.previous }}</button><button class="step-next" :data-go="nextPage(item.key)" type="button">{{ item.key === config.navigation.pages[config.navigation.pages.length - 2]?.key ? text(config.ui.lastStepPrefix) : text(config.ui.nextPrefix) }}{{ pageLabel(nextPage(item.key)) }} <span>{{ config.ui.nextArrow }}</span></button></div>
        </div>
      </section>
      </template>

      <section v-if="currentPage === pageIndex('reply')" class="reply-scene scene page-step" id="reply-scene" :data-page="pageIndex('reply')" :class="{ 'is-active': currentPage === pageIndex('reply') }" :aria-hidden="currentPage !== pageIndex('reply')">
        <canvas ref="fireworksCanvas" class="fireworks-canvas" :class="{ 'is-dimming': !fireworksActive }" v-show="fireworksVisible" aria-hidden="true"></canvas>
        <div class="reply-content" v-show="!fireworksVisible && !finaleVisible">
        <div class="reply-orbit" aria-hidden="true"><span>♡</span></div>
        <span class="reply-star">✳</span><p class="eyebrow">{{ text(config.reply.eyebrow) }}</p><h2>{{ text(config.reply.title[0]) }}<br /><span>{{ text(config.reply.title[1]) }}</span></h2>
        <p class="reply-copy"><template v-for="(line, index) in config.reply.copy" :key="index">{{ text(line) }}<br v-if="index < config.reply.copy.length - 1" /></template></p>
        <div class="reply-actions"><button class="button button-gold" id="yes-button" type="button">{{ config.reply.yesButton }} <span>♡</span></button><button class="button button-quiet" id="later-button" type="button" aria-disabled="true" tabindex="-1">{{ config.reply.laterButton }}</button></div>
        <p class="reply-message" id="reply-message" role="status" aria-live="polite">{{ replyText }}</p>
        <p class="share-note">{{ config.reply.shareNote }}</p>
        <button class="step-back reply-back" :data-go="previousPage('reply')" type="button">{{ config.ui.returnPrevious }}</button>
        </div>
        <div ref="finaleScene" class="finale-scene" v-show="finaleVisible" :aria-hidden="!finaleVisible" aria-live="polite">
          <div v-if="snowballActive" class="snowball-throw" :style="snowballStyle" aria-hidden="true"><span class="snowball-projectile"></span><span class="snowball-burst" @animationend="snowballActive = false"></span></div>
          <svg class="finale-garland" viewBox="0 0 1000 210" preserveAspectRatio="none" aria-hidden="true">
            <path class="garland-cord" d="M0 8Q140 105 275 61T520 60q126 35 214 3T1000 8"/>
            <g class="garland-pine"><path d="M0 4Q61 31 112 88M13 12 3 0m23 21 1-18m17 29 13-19m-2 28 21-16m-1 29 22-11m-1 20 22-8m-1 18 20-3m-73-42-22-3m33 13-20 4m34 4-18 9m34-1-17 12m33 3-13 14"/></g>
            <g class="garland-pine" transform="translate(1000 0) scale(-1 1)"><path d="M0 4Q61 31 112 88M13 12 3 0m23 21 1-18m17 29 13-19m-2 28 21-16m-1 29 22-11m-1 20 22-8m-1 18 20-3m-73-42-22-3m33 13-20 4m34 4-18 9m34-1-17 12m33 3-13 14"/></g>
            <g class="garland-lights"><circle cx="173" cy="69" r="5"/><circle cx="285" cy="62" r="4"/><circle cx="415" cy="46" r="5"/><circle cx="585" cy="65" r="5"/><circle cx="721" cy="64" r="4"/><circle cx="835" cy="45" r="5"/></g>
            <g class="garland-berries"><circle cx="82" cy="61" r="7"/><circle cx="95" cy="70" r="6"/><circle cx="918" cy="61" r="7"/><circle cx="905" cy="70" r="6"/></g>
          </svg>
          <svg class="finale-light-canopy" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
            <g class="canopy-wire"><path d="M-20 28Q250 135 500 92T1020 20"/><path d="M-20 89Q245 183 500 151T1020 74"/><path d="M-20 145Q240 218 500 194T1020 130"/></g>
            <g class="canopy-hangers"><path d="M142 78v40m166-7v39m175-55v44m190-41v47m178-67v38M61 120v42m233-6v37m207-34v46m205-52v40m197-39v37"/></g>
            <g class="canopy-bulbs"><circle cx="142" cy="122" r="10"/><circle cx="308" cy="154" r="8"/><circle cx="483" cy="143" r="12"/><circle cx="673" cy="150" r="9"/><circle cx="851" cy="119" r="11"/><circle cx="61" cy="166" r="8"/><circle cx="294" cy="193" r="11"/><circle cx="501" cy="201" r="8"/><circle cx="706" cy="189" r="12"/><circle cx="903" cy="170" r="8"/></g>
            <g class="canopy-sparkles"><circle cx="81" cy="42" r="3"/><circle cx="227" cy="87" r="4"/><circle cx="397" cy="94" r="3"/><circle cx="580" cy="89" r="4"/><circle cx="771" cy="72" r="3"/><circle cx="946" cy="44" r="4"/></g>
          </svg>
          <svg class="finale-botanical finale-mistletoe" viewBox="0 0 260 300" aria-hidden="true">
            <defs><linearGradient id="mistletoe-leaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#91a9d7"/><stop offset=".48" stop-color="#59789a"/><stop offset="1" stop-color="#294d45"/></linearGradient><radialGradient id="mistletoe-berry" cx="35%" cy="28%"><stop stop-color="#fffdf1"/><stop offset=".7" stop-color="#e5e1ce"/><stop offset="1" stop-color="#aaa88f"/></radialGradient></defs>
            <g class="mistletoe-stems"><path d="M204 8Q171 82 127 127T61 247M158 82Q105 82 58 57M143 111Q105 150 39 153M108 151Q118 198 173 227M77 216Q42 206 24 182"/><path d="M160 78Q148 54 135 38M101 101Q83 79 72 66M92 130Q61 113 44 104M108 170Q79 179 58 196M135 199Q145 227 146 245"/></g>
            <g class="mistletoe-leaves"><path d="M137 40Q115 8 90 18Q89 45 130 52Q121 32 104 24Q122 28 137 40Z"/><path d="M70 66Q42 39 21 52Q28 80 67 79Q53 62 35 58Q54 59 70 66Z"/><path d="M47 105Q17 87 4 105Q17 129 53 119Q35 108 20 109Q36 103 47 105Z"/><path d="M43 153Q12 143 3 164Q21 184 53 164Q32 158 18 163Q32 153 43 153Z"/><path d="M58 196Q29 199 27 222Q51 235 71 205Q50 206 39 216Q48 201 58 196Z"/><path d="M146 245Q130 270 145 287Q169 276 157 243Q148 262 151 276Q142 260 146 245Z"/><path d="M173 227Q198 246 218 232Q211 208 177 216Q193 225 207 222Q192 234 173 227Z"/><path d="M58 57Q47 30 25 35Q17 60 54 70Q43 53 31 47Q48 50 58 57Z"/></g>
            <g class="mistletoe-veins"><path d="M130 49 102 23M66 76 32 57M48 115 18 108M47 161 17 166M63 204 39 218M152 251 151 279M179 221 207 226M54 66 29 42"/></g>
            <g class="mistletoe-berries"><circle cx="127" cy="127" r="9"/><circle cx="143" cy="133" r="8"/><circle cx="136" cy="147" r="8"/><circle cx="149" cy="152" r="6"/><circle cx="112" cy="120" r="6"/></g>
            <g class="mistletoe-bow" transform="translate(201 25)"><path d="M0 0Q-29-28-37-8Q-39 7-5 8Q-28 18-18 31Q-8 38 3 7Q9 35 22 30Q34 21 7 5Q39 10 37-5Q33-23 3-2Z"/><path d="M0 2-15 38M5 3 20 34"/><circle cx="2" cy="3" r="6"/></g>
          </svg>
          <svg id="finale-snowman" ref="finaleSnowman" class="finale-snowman" viewBox="0 0 240 300" role="button" tabindex="0" :aria-label="text(config.reply.snowmanActionLabel)" @click.stop="throwSnowball" @keydown.enter.prevent="throwSnowball" @keydown.space.prevent="throwSnowball">
            <defs>
              <radialGradient id="snowman-snow" cx="34%" cy="26%"><stop stop-color="#fffefa"/><stop offset=".62" stop-color="#f3f6f7"/><stop offset="1" stop-color="#b9cde0"/></radialGradient>
              <radialGradient id="snowman-face-glow" cx="28%" cy="36%"><stop stop-color="#fff" stop-opacity=".58"/><stop offset=".62" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
              <radialGradient id="snowman-blush"><stop stop-color="#f6a49a" stop-opacity=".76"/><stop offset=".6" stop-color="#ef8587" stop-opacity=".52"/><stop offset="1" stop-color="#eb727b" stop-opacity="0"/></radialGradient>
              <linearGradient id="snowman-knit" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ed554c"/><stop offset="1" stop-color="#b92537"/></linearGradient>
              <pattern id="snowman-stripes" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-17)"><rect width="34" height="34" fill="url(#snowman-knit)"/><rect width="14" height="34" fill="#fff7e9"/><path d="M14 0v34" stroke="#dce8ec" stroke-width="2" opacity=".8"/></pattern>
            </defs>
            <rect width="240" height="300" fill="transparent" pointer-events="all" />
            <ellipse cx="124" cy="286" rx="91" ry="10" fill="#101c3a" opacity=".36"/>
            <path d="M54 183 23 163m162 19 33-20" fill="none" stroke="#805d40" stroke-width="9" stroke-linecap="round"/><path d="m31 167-14-13m23 19-2-17m137 15 11-17m-2 24 17-8" fill="none" stroke="#a17b55" stroke-width="4" stroke-linecap="round"/>
            <path d="M18 152Q7 143 4 160L9 178Q8 188 21 191L44 186 54 167 43 154Z" fill="#c93641" stroke="#8d5260" stroke-width="3"/><path d="M188 165 199 151l24 1q14-5 13 9l-7 17q2 12-11 15l-23-7-10-15Z" fill="#c93641" stroke="#8d5260" stroke-width="3"/>
            <path d="M18 152Q31 150 43 158L50 169 43 181 20 183 13 174Z" fill="#f2e8d7" stroke="#a8bdcf" stroke-width="2"/><path d="M190 169 198 157q12-7 25-5l-1 22-8 10-22-5Z" fill="#f2e8d7" stroke="#a8bdcf" stroke-width="2"/>
            <g fill="none" stroke="#fff0d0" stroke-width="1.5" stroke-linecap="round"><path d="M28 169v13m-6-6h12m-10-5 8 8m0-8-8 8M209 169v13m-6-6h12m-10-5 8 8m0-8-8 8"/></g>
            <ellipse cx="122" cy="211" rx="86" ry="83" fill="url(#snowman-snow)" stroke="#8fa9c4" stroke-width="4"/><ellipse cx="122" cy="128" rx="68" ry="69" fill="url(#snowman-snow)" stroke="#8fa9c4" stroke-width="3.2"/><ellipse cx="122" cy="128" rx="66" ry="67" fill="url(#snowman-face-glow)"/>
            <path d="M51 105Q48 72 70 46Q91 19 121 21Q154 20 176 46Q195 70 192 103Q158 92 122 94Q86 94 51 118Z" fill="url(#snowman-stripes)" stroke="#7e9eb9" stroke-width="3.5"/>
            <path d="M48 103Q122 77 196 100L191 118Q124 99 53 126Z" fill="url(#snowman-stripes)" stroke="#7899b6" stroke-width="3.5"/>
            <path d="M56 103Q126 81 188 100" fill="none" stroke="#fff7e8" stroke-width="2" stroke-dasharray="4 7" stroke-linecap="round"/>
            <g fill="#fff7e9" stroke="#aec6d8" stroke-width="2"><circle cx="59" cy="31" r="13"/><circle cx="67" cy="20" r="12"/><circle cx="80" cy="17" r="13"/><circle cx="94" cy="19" r="13"/><circle cx="107" cy="16" r="12"/><circle cx="119" cy="20" r="12"/><circle cx="130" cy="27" r="12"/><circle cx="70" cy="31" r="7"/><circle cx="91" cy="29" r="8"/><circle cx="112" cy="29" r="7"/></g>
            <path d="M65 137q1 13 9 20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/>
            <circle cx="99" cy="124" r="7" fill="#291c27"/><circle cx="151" cy="124" r="7" fill="#291c27"/><circle cx="101" cy="122" r="2.4" fill="#fff"/><circle cx="153" cy="122" r="2.4" fill="#fff"/>
            <ellipse cx="78" cy="146" rx="15" ry="9" fill="url(#snowman-blush)"/><ellipse cx="173" cy="146" rx="15" ry="9" fill="url(#snowman-blush)"/>
            <path d="M119 132Q134 125 148 133Q151 139 137 146Q123 149 119 140Z" fill="#e95e39" stroke="#ba4938" stroke-width="2"/><path d="m126 132 1 9m6-10 1 10m6-9 1 7" stroke="#ffb27e" stroke-width="1.4"/>
            <path d="M108 153Q125 169 145 151" fill="none" stroke="#503745" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M42 174Q118 201 198 169L202 196Q125 231 45 201Z" fill="url(#snowman-stripes)" stroke="#7999b5" stroke-width="3"/>
            <path d="M91 190Q65 212 54 263L48 281Q67 293 91 284L98 259Q103 225 132 201Z" fill="url(#snowman-stripes)" stroke="#7899b6" stroke-width="3"/>
            <path d="M50 271Q68 284 94 273L90 290Q67 301 46 288Z" fill="#bb2d3b" stroke="#8e4a5a" stroke-width="2"/><path d="M54 279v12m7-11v14m7-12v14m7-15v13m7-15v12m7-14v10" stroke="#ee7364" stroke-width="2" stroke-linecap="round"/>
            <g fill="#28364e" stroke="#8799ac" stroke-width="2"><circle cx="123" cy="206" r="9"/><circle cx="123" cy="234" r="9"/><circle cx="123" cy="262" r="9"/></g><g fill="#e8d9bb"><circle cx="120" cy="203" r="2.4"/><circle cx="120" cy="231" r="2.4"/><circle cx="120" cy="259" r="2.4"/></g>
          </svg>
          <svg id="finale-tree-toggle" class="finale-tree" :class="{ 'is-lit': treeLit }" viewBox="0 0 600 650" role="button" tabindex="0" :aria-label="text(config.reply.treeActionLabel)">
            <defs>
              <linearGradient id="tree-bough" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7189bf"/><stop offset=".48" stop-color="#344e86"/><stop offset="1" stop-color="#13254f"/></linearGradient>
              <linearGradient id="tree-shadow" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#405780"/><stop offset="1" stop-color="#101d3e"/></linearGradient>
              <linearGradient id="tree-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0b1"/><stop offset=".55" stop-color="#e8bd67"/><stop offset="1" stop-color="#a96e38"/></linearGradient>
              <radialGradient id="tree-light" cx="35%" cy="28%"><stop stop-color="#fff9cf"/><stop offset=".4" stop-color="#ffdc83"/><stop offset="1" stop-color="#c8773d"/></radialGradient>
              <radialGradient id="tree-star-flare"><stop stop-color="#fffdf0" stop-opacity=".95"/><stop offset=".24" stop-color="#ffe89a" stop-opacity=".58"/><stop offset="1" stop-color="#ffd76e" stop-opacity="0"/></radialGradient>
              <radialGradient id="tree-star-core-fill" cx="32%" cy="28%"><stop stop-color="#fffdf1"/><stop offset=".42" stop-color="#ffcb70"/><stop offset="1" stop-color="#e8783f"/></radialGradient>
              <linearGradient id="tree-star-face" x1=".12" y1=".1" x2=".9" y2=".92"><stop stop-color="#fff8df"/><stop offset=".3" stop-color="#f7cf76"/><stop offset=".62" stop-color="#e99c43"/><stop offset="1" stop-color="#a96332"/></linearGradient>
              <linearGradient id="tree-star-side" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#efbb58"/><stop offset="1" stop-color="#754423"/></linearGradient>
              <radialGradient id="tree-star-jewel" cx="30%" cy="25%"><stop stop-color="#fff8df"/><stop offset=".25" stop-color="#f3ae56"/><stop offset=".72" stop-color="#d74448"/><stop offset="1" stop-color="#762939"/></radialGradient>
              <filter id="tree-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              <g id="tree-poinsettia"><g fill="#fff0d1" stroke="#d4ad68" stroke-width="1.2"><path d="M0 0Q-8-11-7-26Q0-35 7-26Q8-11 0 0Z"/><path d="M0 0Q-8-11-7-26Q0-35 7-26Q8-11 0 0Z" transform="rotate(60)"/><path d="M0 0Q-8-11-7-26Q0-35 7-26Q8-11 0 0Z" transform="rotate(120)"/><path d="M0 0Q-8-11-7-26Q0-35 7-26Q8-11 0 0Z" transform="rotate(180)"/><path d="M0 0Q-8-11-7-26Q0-35 7-26Q8-11 0 0Z" transform="rotate(240)"/><path d="M0 0Q-8-11-7-26Q0-35 7-26Q8-11 0 0Z" transform="rotate(300)"/></g><circle r="5.5" fill="#c84046" stroke="#ffe5a1" stroke-width="1.5"/><circle r="2" fill="#ffe9a1"/></g>
            </defs>
            <ellipse cx="300" cy="610" rx="206" ry="16" fill="#d8ad61" opacity=".12"/>
            <path d="M290 555h20v67h-20z" fill="#7c4c35"/><path d="M278 622h44l17 12h-78z" fill="#b98751" opacity=".85"/>
            <path d="M300 56 276 110 290 106 251 157 268 151 225 206 245 199 202 255 225 247 178 304 207 295 156 352 192 340 134 404 176 391 116 454 164 443 106 507 183 493 231 520 300 497 369 520 417 493 494 507 436 443 484 454 424 391 466 404 408 340 444 352 393 295 422 304 375 247 398 255 355 199 375 206 332 151 349 157 310 106 324 110Z" fill="url(#tree-shadow)" stroke="#c5a96e" stroke-opacity=".55" stroke-width="1.6"/>
            <path d="M300 63 282 111 296 108 260 157 276 153 237 205 256 200 214 255 238 250 192 303 218 296 170 351 202 342 148 403 186 394 130 452 175 443 122 500 187 489 231 514 300 489 369 514 413 489 478 500 425 443 470 452 414 394 452 403 398 342 430 351 382 296 408 303 362 250 386 255 344 200 363 205 324 153 340 157 304 108 318 111Z" fill="url(#tree-bough)" opacity=".92"/>
            <g fill="none" stroke="#8cad83" stroke-opacity=".48" stroke-width="1.5" stroke-linecap="round">
              <path d="M300 85Q272 150 225 199M300 104Q330 158 375 206M300 133Q259 205 202 256M300 154Q350 209 398 255M300 183Q248 256 178 305M300 203Q356 267 422 304M300 237Q237 315 156 353M300 257Q372 318 444 352M300 292Q231 371 134 405M300 315Q379 375 466 405M300 354Q233 428 116 455M300 376Q390 428 484 455M300 420Q232 472 106 508M300 439Q387 477 494 508"/>
              <path d="M282 112 250 124m60-7 31 17m-73 46-39 13m76-22 52 25m-109 40-46 20m104-14 65 29m-137 35-52 25m131-18 74 34m-159 37-58 29m153-22 83 38m-180 28-64 34m177-24 82 36m-191 29-63 30m189-20 60 26"/>
            </g>
            <g class="tree-stars" fill="url(#tree-gold)" stroke="#fff0bd" stroke-opacity=".7" stroke-width="1">
              <circle class="tree-topper-ring" cx="300" cy="47" r="32" fill="none" stroke="#ffe8a1" stroke-width="1.4" stroke-dasharray="2 7"/>
              <circle class="tree-star-aura" cx="300" cy="47" r="40" fill="url(#tree-star-flare)"/>
              <path class="tree-star-rays" d="M300 2v-12m0 114v12m-45-69h-13m116 0h13m-83-32-9-9m82 82 9 9m0-82-9 9m-82 82-9 9"/>
              <g class="tree-topper-emblem">
                <path class="tree-topper-star-side" d="M300 10 307 40 330 25 315 45 341 49 315 55 329 77 306 62 300 91 294 62 271 77 285 55 259 49 285 45 270 25 293 40Z" transform="translate(0 4)"/>
                <path class="tree-topper-star" d="M300 5 307 36 330 20 314 42 345 47 314 52 330 74 307 58 300 89 293 58 270 74 286 52 255 47 286 42 270 20 293 36Z"/>
                <path class="tree-topper-facet" d="M300 11 304 43 337 47 304 51 300 83 296 51 263 47 296 43Z"/>
                <g class="tree-topper-inlays" fill="none" stroke-linecap="round">
                  <path class="inlay-green" d="M274 34Q283 21 297 20"/><path class="inlay-orange" d="M304 20Q319 22 326 34"/>
                  <path class="inlay-red" d="M326 59Q320 70 306 74"/><path class="inlay-white" d="M294 74Q279 72 273 60"/>
                </g>
                <path class="tree-topper-cut" d="M300 13v68m-32-34h64m-48-21 32 43m0-43-32 43"/>
                <circle class="tree-topper-core" cx="300" cy="47" r="8"/><circle class="tree-topper-core-glint" cx="297" cy="44" r="2.2"/>
              </g>
              <path d="m233 217 5 14 15 1-12 9 4 14-12-8-12 8 4-14-12-9 15-1z"/><path d="m375 260 4 12 13 1-10 8 3 12-10-7-11 7 4-12-10-8 13-1z"/>
              <path d="m193 337 5 14 14 1-11 9 4 13-12-8-12 8 4-13-11-9 14-1z"/><path d="m424 360 4 12 13 1-10 8 3 12-10-7-11 7 4-12-10-8 13-1z"/>
              <path d="m255 427 4 12 13 1-10 8 3 12-10-7-11 7 4-12-10-8 13-1z"/><path d="m357 459 5 14 14 1-11 9 4 13-12-8-12 8 4-13-11-9 14-1z"/>
            </g>
            <g class="tree-flowers"><use href="#tree-poinsettia" transform="translate(246 260) scale(.72)"/><use href="#tree-poinsettia" transform="translate(358 327) scale(.58)"/><use href="#tree-poinsettia" transform="translate(218 412) scale(.63)"/><use href="#tree-poinsettia" transform="translate(331 453) scale(.48)"/></g>
            <g class="tree-lights" fill="url(#tree-light)" stroke="#fff0c6" stroke-width="1.2">
              <circle cx="328" cy="130" r="4"/><circle cx="300" cy="170" r="6"/><circle cx="345" cy="226" r="6"/><circle cx="229" cy="226" r="4"/><circle cx="257" cy="247" r="7"/><circle cx="302" cy="277" r="5"/><circle cx="374" cy="283" r="4"/><circle cx="213" cy="300" r="7"/><circle cx="390" cy="318" r="7"/><circle cx="278" cy="335" r="6"/><circle cx="252" cy="371" r="4"/><circle cx="337" cy="385" r="8"/><circle cx="392" cy="390" r="4"/><circle cx="182" cy="399" r="6"/><circle cx="418" cy="420" r="7"/><circle cx="241" cy="458" r="8"/><circle cx="286" cy="477" r="5"/><circle cx="363" cy="479" r="6"/>
            </g>
            <g class="tree-light-sparkles" fill="#fff1b7" stroke="#ffdc78" stroke-width=".7" aria-hidden="true">
              <path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" transform="translate(339 151) scale(.72)"/>
              <path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" transform="translate(263 214) scale(.62)"/>
              <path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" transform="translate(385 267) scale(.8)"/>
              <path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" transform="translate(217 321) scale(.74)"/>
              <path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" transform="translate(372 361) scale(.68)"/>
              <path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" transform="translate(168 410) scale(.8)"/>
              <path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" transform="translate(436 438) scale(.72)"/>
            </g>
            <g class="tree-lighting-trail" aria-hidden="true">
              <path class="tree-light-ribbon" pathLength="1" d="M300 76C287 108 266 127 277 165S333 218 321 254 266 306 278 345 337 405 323 441 292 480 300 512"/>
              <g class="tree-light-runner">
                <animateMotion ref="treeRunnerMotion" dur="2.8s" begin="indefinite" fill="freeze" path="M300 76C287 108 266 127 277 165S333 218 321 254 266 306 278 345 337 405 323 441 292 480 300 512"/>
                <circle r="10" fill="url(#tree-light)" stroke="#fff4c4" stroke-width="2" filter="url(#tree-glow)"/>
                <circle r="3.5" fill="#fffef0"/>
              </g>
            </g>
            <g class="tree-baubles" fill="#c83d4e" stroke="#f5c57c" stroke-width="1.3"><circle cx="330" cy="183" r="5"/><circle cx="281" cy="286" r="6"/><circle cx="366" cy="350" r="5"/><circle cx="204" cy="374" r="6"/><circle cx="310" cy="422" r="5"/><circle cx="394" cy="462" r="5"/><circle cx="270" cy="190" r="4"/><circle cx="402" cy="246" r="4"/></g>
            <g fill="none" stroke="url(#tree-gold)" stroke-width="2.2"><path d="M300 112Q242 171 300 226T300 345 300 471" stroke-dasharray="2 7"/><path d="M290 623h20"/></g>
            <path d="M300 185c-18-21-43 3 0 31 43-28 18-52 0-31Z" fill="#cf5547" stroke="url(#tree-gold)" stroke-width="2"/><path d="M300 199q-28-28-30-6-1 16 30 15 31 1 30-15-2-22-30 6" fill="none" stroke="url(#tree-gold)" stroke-width="5"/>
          </svg>
          <div class="finale-poster-content">
            <p class="finale-eyebrow">{{ text(config.reply.finaleEyebrow) }}</p>
            <h2 class="finale-title">{{ text(config.reply.finaleTitle) }}</h2>
            <div class="finale-divider" aria-hidden="true"><span>✦</span></div>
            <p class="finale-copy">{{ text(config.reply.finaleCopy) }}</p>
            <p class="finale-signature">{{ text(config.reply.finaleSignature) }}</p>
            <div class="finale-actions">
              <button id="replay-fireworks" class="finale-replay" type="button"><span>{{ text(config.reply.replayButton) }}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5M19 12a7 7 0 1 1-2-4.9L20 12"/></svg></button>
              <button id="finale-home" class="finale-home" type="button" :aria-label="text(config.reply.homeButton)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg><span>{{ text(config.reply.homeButton) }}</span></button>
              <button ref="calendarReopenButton" class="finale-calendar" type="button" :aria-label="text(config.calendar.reopenButton)" @click="openCalendarPrompt"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h3m3 0h3"/></svg><span>{{ text(config.calendar.reopenButton) }}</span></button>
          </div>
          </div>
          <div v-if="calendarPromptOpen" class="calendar-prompt-layer">
            <button class="calendar-prompt-backdrop" type="button" :aria-label="text(config.calendar.skipButton)" @click="closeCalendarPrompt"></button>
            <section ref="calendarDialog" class="calendar-prompt" role="dialog" aria-modal="true" aria-labelledby="calendar-prompt-title" aria-describedby="calendar-prompt-copy">
              <span class="calendar-prompt-mark" aria-hidden="true">✧</span>
              <p class="calendar-prompt-eyebrow">SAVE THE DATE</p>
              <h3 id="calendar-prompt-title">{{ text(config.calendar.promptTitle) }}</h3>
              <p id="calendar-prompt-copy" class="calendar-prompt-copy">{{ text(config.calendar.promptCopy) }}</p>
              <div class="calendar-prompt-actions">
                <a ref="calendarPrimaryAction" class="calendar-prompt-primary" :href="assetUrl(config.calendar.filename)" @click="closeCalendarPrompt">{{ text(config.calendar.appleButton) }}</a>
                <a class="calendar-prompt-secondary" :href="googleCalendarLink" target="_blank" rel="noopener noreferrer" @click="closeCalendarPrompt">{{ text(config.calendar.googleButton) }}</a>
              </div>
              <button class="calendar-prompt-skip" type="button" @click="closeCalendarPrompt">{{ text(config.calendar.skipButton) }}</button>
              <p class="calendar-prompt-hint">{{ text(config.calendar.importHint) }}</p>
            </section>
          </div>
        </div>
      </section>
    </main>
</div>
</template>
<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { startChristmasMusic } from './christmasMusic.js'
import { playTreeLightingSound } from './treeLightingSound.js'
import { playGiftBellSound } from './giftBellSound.js'
import { playFireworksSound } from './fireworksSound.js'
import { googleCalendarUrl } from './calendar.js'
import { cardConfig, formatCardText } from './config.js'
const config = cardConfig
const assetUrl = (name) => `${import.meta.env.BASE_URL}${name}`
const googleCalendarLink = googleCalendarUrl(config)
const pageFromHash = () => {
  const page = Number(window.location.hash.match(/^#step-(\d+)$/)?.[1]) - 1
  return Number.isInteger(page) && page >= 0 && page < config.navigation.pages.length ? page : 0
}
const currentPage = ref(pageFromHash())
const flowerPetals = ref([])
let flowerPetalTimer
let flowerNodTimer
let flowerPetalId = 0
function scatterFlowerPetals() {
  if (currentPage.value !== pageIndex('confession')) return
  const flower = document.querySelector('.confession-lisianthus')
  const page = document.querySelector('#confession')
  if (!flower || !page) return
  const flowerBounds = flower.getBoundingClientRect()
  const pageBounds = page.getBoundingClientRect()
  flower.classList.remove('is-nodding')
  void flower.getBoundingClientRect()
  flower.classList.add('is-nodding')
  window.clearTimeout(flowerNodTimer)
  flowerNodTimer = window.setTimeout(() => flower.classList.remove('is-nodding'), 1050)
  flowerPetals.value = Array.from({ length: 13 }, (_, index) => ({
    id: ++flowerPetalId,
    x: flowerBounds.left - pageBounds.left + page.scrollLeft + flowerBounds.width * (.33 + Math.random() * .34),
    y: flowerBounds.top - pageBounds.top + page.scrollTop + flowerBounds.height * (.3 + Math.random() * .14),
    dx: -75 + Math.random() * 150,
    dy: 125 + Math.random() * 125,
    sway: -18 + Math.random() * 36,
    rotate: (index % 2 ? 1 : -1) * (100 + Math.random() * 220),
    delay: 250 + Math.random() * 180,
    size: 7 + Math.random() * 5,
  }))
  window.clearTimeout(flowerPetalTimer)
  flowerPetalTimer = window.setTimeout(() => { flowerPetals.value = [] }, 2900)
}
const ticketAdmitted = ref(false)
const ticketPunching = ref(false)
let ticketPunchTimer
function admitTicket() {
  if (ticketAdmitted.value) return
  ticketAdmitted.value = true
  ticketPunching.value = true
  ticketPunchTimer = window.setTimeout(() => { ticketPunching.value = false }, 900)
}
const sidebarOpen = ref(false)
const musicPlaying = ref(false)
let stopMusic
let musicStarting = false
function onFirstMusicInteraction() {
  document.removeEventListener('pointerdown', onFirstMusicInteraction)
  document.removeEventListener('keydown', onFirstMusicInteraction)
  if (stopMusic || currentPage.value !== pageIndex('cover')) return
  window.setTimeout(() => {
    if (!stopMusic && currentPage.value === pageIndex('cover')) void toggleMusic()
  }, musicStarting ? 700 : 0)
}
async function toggleMusic() {
  if (stopMusic) {
    stopMusic()
    stopMusic = undefined
    musicPlaying.value = false
    return
  }
  if (musicStarting) return
  musicStarting = true
  try {
    const stop = await startChristmasMusic()
    if (currentPage.value === pageIndex('cover')) {
      stopMusic = stop
      musicPlaying.value = true
    } else {
      stop()
    }
  } catch {
    musicPlaying.value = false
  } finally {
    musicStarting = false
  }
}
const replyText = ref('')
const giftPhase = ref('idle')
let stopGiftBellSound
const residentsCelebrating = ref(false)
const residentPetals = [
  { x: -112, y: -70, fallX: -145, fallY: 76, rotate: -160, delay: 0, color: '#f7d5c5' },
  { x: -74, y: -112, fallX: -102, fallY: 48, rotate: 135, delay: 65, color: '#f4e6c7' },
  { x: -38, y: -86, fallX: -57, fallY: 105, rotate: -190, delay: 130, color: '#e89591' },
  { x: 18, y: -118, fallX: 7, fallY: 53, rotate: 170, delay: 35, color: '#fff0d6' },
  { x: 68, y: -95, fallX: 92, fallY: 91, rotate: -145, delay: 105, color: '#f3b1a0' },
  { x: 109, y: -61, fallX: 145, fallY: 74, rotate: 185, delay: 175, color: '#f8d8a1' },
  { x: -129, y: -25, fallX: -155, fallY: 117, rotate: 205, delay: 145, color: '#d9e9d4' },
  { x: -88, y: -43, fallX: -115, fallY: 125, rotate: -130, delay: 225, color: '#f5c1b9' },
  { x: -10, y: -130, fallX: -25, fallY: 40, rotate: 210, delay: 190, color: '#f7e6c9' },
  { x: 44, y: -56, fallX: 58, fallY: 120, rotate: -175, delay: 255, color: '#deecdd' },
  { x: 94, y: -23, fallX: 130, fallY: 135, rotate: 150, delay: 90, color: '#f1aaa4' },
  { x: 7, y: -72, fallX: 31, fallY: 116, rotate: -220, delay: 310, color: '#f8d8a1' },
]
const treeLit = ref(false)
const snowballActive = ref(false)
const snowballStyle = ref({})
const finaleScene = ref(null)
const finaleSnowman = ref(null)
const treeRunnerMotion = ref(null)
let stopTreeLightingSound
const fireworksActive = ref(false)
const fireworksVisible = ref(false)
const finaleVisible = ref(false)
const calendarPromptOpen = ref(false)
const calendarDialog = ref(null)
const calendarPrimaryAction = ref(null)
const calendarReopenButton = ref(null)
const fireworksCanvas = ref(null)
let countdownTimer
let envelopeTimer
let laterEscapes = 0
let fireworksFrame
let fireworksResize
let fireworksContext
let fireworksParticles = []
let fireworksLastLaunch = 0
let fireworksEndTimer
let fireworksFadeTimer
let fireworksSound
const decorationResetTimers = new WeakMap()
const dateParts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Taipei', year: 'numeric', month: 'numeric', day: 'numeric',
}).formatToParts(new Date(config.date.countdownAt)).map(({ type, value }) => [type, value]))
const ordinal = (day) => {
  const number = Number(day)
  const suffix = number % 100 >= 11 && number % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[number % 10] || 'th')
  return suffix.toUpperCase()
}
const dateDisplay = {
  year: dateParts.year,
  monthNumber: dateParts.month,
  day: dateParts.day,
  ordinal: ordinal(dateParts.day),
  monthEnglish: new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Taipei', month: 'long' }).format(new Date(config.date.countdownAt)).toUpperCase(),
  monthShort: new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Taipei', month: 'short' }).format(new Date(config.date.countdownAt)).toUpperCase(),
  weekday: new Intl.DateTimeFormat('zh-TW', { timeZone: 'Asia/Taipei', weekday: 'long' }).format(new Date(config.date.countdownAt)),
  short: `${dateParts.month} 月 ${dateParts.day} 日`,
  ticket: `${new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Taipei', month: 'short' }).format(new Date(config.date.countdownAt)).toUpperCase()} ${dateParts.day}, ${dateParts.year}`,
}
const text = (value) => formatCardText(value, { ...config.people, shortDate: dateDisplay.short, day: dateDisplay.day, monthShort: dateDisplay.monthShort })
const pageNumber = (page) => String(page + 1).padStart(2, '0')
const pageIndex = (key) => config.navigation.pages.findIndex((page) => page.key === key)
const pageLabel = (index) => text(config.navigation.pages[index]?.label ?? '')
const nextPage = (key) => Math.min(config.navigation.pages.length - 1, pageIndex(key) + 1)
const previousPage = (key) => Math.max(0, pageIndex(key) - 1)
function stopFireworks() {
  fireworksSound?.stop()
  fireworksSound = undefined
  window.clearTimeout(fireworksEndTimer)
  window.clearTimeout(fireworksFadeTimer)
  fireworksActive.value = false
  fireworksVisible.value = false
  finaleVisible.value = false
  calendarPromptOpen.value = false
  if (fireworksFrame) window.cancelAnimationFrame(fireworksFrame)
  if (fireworksResize) window.removeEventListener('resize', fireworksResize)
  fireworksFrame = undefined
  fireworksResize = undefined
  fireworksContext = undefined
  fireworksParticles = []
  fireworksLastLaunch = 0
}
function finishFireworks() {
  fireworksSound?.stop()
  fireworksSound = undefined
  fireworksEndTimer = undefined
  fireworksActive.value = false
  if (fireworksFrame) window.cancelAnimationFrame(fireworksFrame)
  if (fireworksResize) window.removeEventListener('resize', fireworksResize)
  fireworksFrame = undefined
  fireworksResize = undefined
  fireworksContext = undefined
  fireworksParticles = []
  fireworksFadeTimer = window.setTimeout(() => {
    fireworksVisible.value = false
    finaleVisible.value = true
    openCalendarPrompt()
    fireworksFadeTimer = undefined
  }, 350)
}
function startFireworks() {
  if (fireworksActive.value) return
  fireworksSound?.stop()
  fireworksSound = playFireworksSound()
  calendarPromptOpen.value = false
  snowballActive.value = false
  window.clearTimeout(fireworksEndTimer)
  window.clearTimeout(fireworksFadeTimer)
  treeLit.value = false
  finaleVisible.value = false
  fireworksVisible.value = true
  fireworksActive.value = true
  fireworksEndTimer = window.setTimeout(finishFireworks, 3500)
  nextTick(() => {
    if (!fireworksActive.value || currentPage.value !== pageIndex('reply')) return
    const canvas = fireworksCanvas.value
    if (!canvas) return
    const context = canvas.getContext('2d', { alpha: false })
    if (!context) return
    const rockets = []
    const palette = ['#ff624d', '#ff8a43', '#f7be53', '#d83c52', '#fff0d4']
    const batches = Array.from({ length: palette.length * 8 }, () => [])
    const startedAt = performance.now()
    const launchTimes = [120, 680, 1240, 1800]
    let launchCount = 0
    let finaleLaunched = false
    const resize = () => {
      const ratio = window.matchMedia('(max-width: 700px)').matches ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.fillStyle = '#172447'
      context.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight)
    }
    fireworksResize = resize
    window.addEventListener('resize', resize, { passive: true })
    resize()
    const burst = (x, y, colorIndex, pattern = 'chrysanthemum') => {
      fireworksSound?.burst(pattern === 'willow' ? 0.8 : 1)
      const count = (window.matchMedia('(max-width: 700px)').matches ? 48 : 92) + Math.floor(Math.random() * 16)
      const ring = pattern === 'ring'
      const willow = pattern === 'willow'
      const offset = Math.random() * Math.PI * 2
      for (let index = 0; index < count; index += 1) {
        const angle = index / count * Math.PI * 2 + offset + (Math.random() - .5) * .035
        const speed = (ring ? 3.2 + Math.random() * .8 : willow ? 2 + Math.random() * 1.7 : 2.2 + Math.random() * 2.6)
        const tint = index % 7 === 0 ? 4 : index % 4 === 0 ? 2 : colorIndex
        fireworksParticles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed + (willow ? .2 : 0), colorIndex: tint, alpha: 1, decay: willow ? .02 + Math.random() * .006 : .023 + Math.random() * .009, gravity: willow ? .045 : .035 + Math.random() * .018, drag: .986, tail: 2.2 + Math.random() * 2.2 })
      }
      for (let index = 0; index < (window.matchMedia('(max-width: 700px)').matches ? 8 : 18); index += 1) {
        const angle = Math.random() * Math.PI * 2
        const speed = .8 + Math.random() * 2.4
        fireworksParticles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, colorIndex: index % 3 === 0 ? 4 : 2, alpha: .9, decay: .035 + Math.random() * .018, gravity: .025, drag: .98, tail: 1.5 })
      }
    }
    let lastTime = 0
    const animate = (time) => {
      if (!fireworksActive.value || currentPage.value !== pageIndex('reply')) return
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const elapsed = time - startedAt
      const dt = Math.min((time - (lastTime || time)) / 16.67, 1.5)
      lastTime = time
      context.globalCompositeOperation = 'source-over'
      context.fillStyle = 'rgba(18, 30, 56, 0.24)'
      context.fillRect(0, 0, width, height)
      if (launchCount < launchTimes.length && elapsed >= launchTimes[launchCount]) {
        const colorIndex = [0, 2, 3, 1][launchCount]
        const targetX = width * ([.28, .68, .4, .72][launchCount] + (Math.random() - .5) * .1)
        const targetY = height * (.18 + Math.random() * .14)
        rockets.push({ x: width * (.18 + Math.random() * .64), y: height + 12, targetX, targetY, speed: 13 + Math.random() * 2, colorIndex, pattern: launchCount === 2 ? 'willow' : 'chrysanthemum' })
        launchCount += 1
      }
      if (!finaleLaunched && elapsed >= 2160) {
        finaleLaunched = true
        ;[
          { x: .36, y: .2, colorIndex: 2 },
          { x: .64, y: .24, colorIndex: 0 },
        ].forEach((shell) => rockets.push({ x: width * (shell.x + (Math.random() - .5) * .08), y: height + 12, targetX: width * shell.x, targetY: height * shell.y, speed: 14, colorIndex: shell.colorIndex, pattern: 'chrysanthemum' }))
      }
      context.globalCompositeOperation = 'lighter'
      for (let index = rockets.length - 1; index >= 0; index -= 1) {
        const rocket = rockets[index]
        const dx = rocket.targetX - rocket.x
        const dy = rocket.targetY - rocket.y
        const distance = Math.hypot(dx, dy)
        if (distance < rocket.speed * dt + 5) {
          burst(rocket.targetX, rocket.targetY, rocket.colorIndex, rocket.pattern)
          rockets.splice(index, 1)
          continue
        }
        rocket.px = rocket.x
        rocket.py = rocket.y
        const step = rocket.speed * dt / distance
        rocket.x += dx * step
        rocket.y += dy * step
        context.beginPath()
        context.moveTo(rocket.px, rocket.py)
        context.lineTo(rocket.x, rocket.y)
        context.strokeStyle = palette[rocket.colorIndex]
        context.lineWidth = 1.8
        context.stroke()
      }
      for (const batch of batches) batch.length = 0
      let writeIndex = 0
      for (let index = 0; index < fireworksParticles.length; index += 1) {
        const particle = fireworksParticles[index]
        particle.x += particle.vx * dt
        particle.y += particle.vy * dt
        particle.vy += particle.gravity * dt
        particle.vx *= particle.drag
        particle.vy *= particle.drag
        particle.alpha -= particle.decay * dt
        if (particle.alpha <= 0) continue
        fireworksParticles[writeIndex] = particle
        writeIndex += 1
        const opacityBand = Math.min(7, Math.floor(particle.alpha * 8))
        const batch = batches[particle.colorIndex * 8 + opacityBand]
        const tail = particle.tail * dt
        batch.push(particle.x - particle.vx * tail, particle.y - particle.vy * tail, particle.x, particle.y)
      }
      fireworksParticles.length = writeIndex
      context.lineCap = 'round'
      context.lineWidth = 1.35
      for (let index = 0; index < batches.length; index += 1) {
        const batch = batches[index]
        if (!batch.length) continue
        context.globalAlpha = (index % 8 + 1) / 8
        context.strokeStyle = palette[Math.floor(index / 8)]
        context.beginPath()
        for (let offset = 0; offset < batch.length; offset += 4) {
          context.moveTo(batch[offset], batch[offset + 1])
          context.lineTo(batch[offset + 2], batch[offset + 3])
        }
        context.stroke()
      }
      context.globalAlpha = 1
      fireworksFrame = window.requestAnimationFrame(animate)
    }
    fireworksFrame = window.requestAnimationFrame(animate)
  })
}
function goTo(index, push = true) {
  const target = Math.max(0, Math.min(config.navigation.pages.length - 1, Number(index)))
  if (!Number.isInteger(target) || target === currentPage.value) return
  if (target !== pageIndex('reply')) {
    stopTreeLightingSound?.()
    stopTreeLightingSound = undefined
    snowballActive.value = false
  }
  if (target !== pageIndex('cover') && stopMusic) {
    stopMusic()
    stopMusic = undefined
    musicPlaying.value = false
  }
  const focusedElement = document.activeElement
  if (focusedElement instanceof HTMLElement && focusedElement.closest('.page-step')) focusedElement.blur()
  if (envelopeTimer) {
    window.clearTimeout(envelopeTimer)
    envelopeTimer = undefined
  }
  if (target === pageIndex('gift') || currentPage.value === pageIndex('gift')) {
    stopGiftBellSound?.()
    stopGiftBellSound = undefined
    giftPhase.value = 'idle'
    residentsCelebrating.value = false
  }
  if (currentPage.value === pageIndex('confession')) {
    window.clearTimeout(flowerPetalTimer)
    window.clearTimeout(flowerNodTimer)
    flowerPetals.value = []
    document.querySelector('.confession-lisianthus')?.classList.remove('is-nodding')
  }
  if (target === pageIndex('cover')) {
    document.querySelector('#envelope')?.classList.remove('is-open')
    const openButton = document.querySelector('#open-envelope')
    openButton?.classList.remove('is-opening')
    openButton?.removeAttribute('disabled')
    openButton?.removeAttribute('aria-busy')
  }
  if (target === pageIndex('reply')) {
    laterEscapes = 0
    const laterButton = document.querySelector('#later-button')
    laterButton?.classList.remove('is-dodging')
    laterButton?.style.removeProperty('--dodge-x')
    laterButton?.style.removeProperty('--dodge-y')
    if (laterButton) laterButton.textContent = text(config.reply.laterButton)
  }
  if (target !== pageIndex('reply')) {
    fireworksActive.value = false
    stopFireworks()
  }
  currentPage.value = target
  sidebarOpen.value = false
  nextTick(() => document.querySelector('.page-step.is-active')?.scrollTo(0, 0))
  if (push) history.pushState({ page: target }, '', '#step-' + (target + 1))
}
function updateCountdown() {
  const target = new Date(config.date.countdownAt).getTime()
  const remaining = Math.max(0, target - Date.now())
  const values = { days: Math.floor(remaining / 86400000), hours: Math.floor((remaining / 3600000) % 24), minutes: Math.floor((remaining / 60000) % 60), seconds: Math.floor((remaining / 1000) % 60) }
  for (const [id, value] of Object.entries(values)) {
    const node = document.getElementById(id)
    if (node) node.textContent = String(value).padStart(2, '0')
  }
}
function handleSantaAnimationEnd(event) {
  if (event.target === event.currentTarget && event.animationName === 'sleighRun' && giftPhase.value === 'santa') giftPhase.value = 'smoke'
}
function handleSmokeAnimationEnd(event) {
  if (event.target === event.currentTarget && event.animationName === 'giftSmokeVeil' && giftPhase.value === 'smoke') giftPhase.value = 'residents'
}
function handleResidentsAnimationEnd(event) {
  if (event.target === event.currentTarget && event.animationName === 'residentsCelebrate') residentsCelebrating.value = false
}
function handleClick(event) {
  const stepButton = event.target.closest('[data-go]')
  if (stepButton) { goTo(stepButton.dataset.go); return }
  if (event.target.closest('#finale-tree-toggle')) {
    activateChristmasTree()
    return
  }
  if (event.target.closest('#open-envelope, #envelope')) {
    const envelope = document.querySelector('#envelope')
    const openButton = document.querySelector('#open-envelope')
    if (envelope?.classList.contains('is-open')) return
    envelope?.classList.add('is-open')
    openButton?.classList.add('is-opening')
    openButton?.setAttribute('disabled', '')
    openButton?.setAttribute('aria-busy', 'true')
    envelopeTimer = window.setTimeout(() => {
      envelopeTimer = undefined
      goTo(pageIndex('confession'))
    }, 1900)
    return
  }
  if (event.target.closest('#gift-reveal')) {
    if (giftPhase.value === 'idle') {
      stopGiftBellSound = playGiftBellSound()
      giftPhase.value = 'santa'
    }
    return
  }
  if (event.target.closest('#gift-residents-celebrate')) {
    residentsCelebrating.value = true
    return
  }
  if (event.target.closest('#replay-fireworks')) {
    startFireworks()
    return
  }
  if (event.target.closest('#finale-home')) {
    goTo(pageIndex('cover'))
    return
  }
  if (event.target.closest('#yes-button, #later-button')) {
    const yes = Boolean(event.target.closest('#yes-button'))
    if (yes) { startFireworks(); return }
    const message = text(yes ? config.reply.yesMessage : config.reply.laterMessage)
    navigator.clipboard?.writeText(message).then(
      () => { replyText.value = text(config.ui.copiedPrefix) + message + text(config.ui.copiedSuffix) },
      () => { replyText.value = text(config.ui.copyFallbackPrefix) + message + config.ui.copyFallbackSuffix }
    ).catch(() => { replyText.value = text(config.ui.copyFallbackPrefix) + message + config.ui.copyFallbackSuffix })
  }
}
function onHistory(event) { goTo(event.state?.page ?? pageFromHash(), false) }
function onKey(event) {
  if (calendarPromptOpen.value) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeCalendarPrompt()
      return
    }
    if (event.key === 'Tab') {
      const focusable = [...(calendarDialog.value?.querySelectorAll('a, button') ?? [])]
      if (focusable.length) {
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    return
  }
  if ((event.key === 'Enter' || event.key === ' ') && document.activeElement?.id === 'finale-tree-toggle') {
    event.preventDefault()
    activateChristmasTree()
    return
  }
  if (event.key === 'ArrowRight' && currentPage.value < config.navigation.pages.length - 1) goTo(currentPage.value + 1)
  if (event.key === 'ArrowLeft' && currentPage.value > 0) goTo(currentPage.value - 1)
}
function activateChristmasTree() {
  stopTreeLightingSound?.()
  stopTreeLightingSound = playTreeLightingSound()
  treeLit.value = false
  nextTick(() => {
    treeLit.value = true
    nextTick(() => treeRunnerMotion.value?.beginElement?.())
  })
}
function openCalendarPrompt() {
  calendarPromptOpen.value = true
  nextTick(() => calendarPrimaryAction.value?.focus())
}
function closeCalendarPrompt() {
  calendarPromptOpen.value = false
  nextTick(() => calendarReopenButton.value?.focus())
}
function throwSnowball() {
  const scene = finaleScene.value?.getBoundingClientRect()
  const snowman = finaleSnowman.value?.getBoundingClientRect()
  if (!scene || !snowman || !finaleVisible.value) return
  const startX = snowman.right - scene.left - snowman.width * .1
  const startY = snowman.top - scene.top + snowman.height * .57
  snowballStyle.value = {
    '--snowball-x': `${startX}px`,
    '--snowball-y': `${startY}px`,
    '--snowball-dx': `${scene.width * .5 - startX}px`,
    '--snowball-dy': `${scene.height * .53 - startY}px`,
  }
  snowballActive.value = false
  nextTick(() => { if (finaleVisible.value) snowballActive.value = true })
}
function moveLaterButton(button) {
  const escapes = [
    { x: -52, y: -38 },
    { x: 62, y: 32 },
    { x: -34, y: 48 },
    { x: 48, y: -28 },
    { x: -62, y: 8 },
  ]
  const move = escapes[laterEscapes % escapes.length]
  const scale = window.innerWidth < 500 ? .72 : 1
  const bounds = button.getBoundingClientRect()
  const baseLeft = bounds.left - (Number.parseFloat(button.style.getPropertyValue('--dodge-x')) || 0)
  const baseTop = bounds.top - (Number.parseFloat(button.style.getPropertyValue('--dodge-y')) || 0)
  const x = Math.max(12 - baseLeft, Math.min(move.x * scale, window.innerWidth - 12 - baseLeft - bounds.width))
  const y = Math.max(12 - baseTop, Math.min(move.y * scale, window.innerHeight - 12 - baseTop - bounds.height))
  laterEscapes += 1
  button.style.setProperty('--dodge-x', x + 'px')
  button.style.setProperty('--dodge-y', y + 'px')
  button.classList.add('is-dodging')
}
function onPosterDecorationPointerOver(event) {
  if (currentPage.value !== pageIndex('cover')) return
  const decoration = event.target.closest?.('.poster-bell, .poster-ornament, .poster-star, .poster-gift')
  if (!decoration || (event.relatedTarget && decoration.contains(event.relatedTarget))) return
  let stateClass = decoration.classList.contains('poster-gift') ? 'is-noticed' : 'is-opening'
  if (decoration.classList.contains('poster-bell')) stateClass = 'is-ringing'
  else if (decoration.classList.contains('poster-ornament')) stateClass = 'is-swinging'
  else if (decoration.classList.contains('poster-star')) stateClass = 'is-swaying'
  if (decoration.classList.contains(stateClass)) return
  decoration.classList.add(stateClass)
  const previousTimer = decorationResetTimers.get(decoration)
  if (previousTimer) window.clearTimeout(previousTimer)
  decorationResetTimers.set(decoration, window.setTimeout(() => {
    decoration.classList.remove(stateClass)
    decorationResetTimers.delete(decoration)
  }, stateClass === 'is-swinging' ? 1600 : 1000))
}
function onLisianthusPointerMove(event) {
  if (currentPage.value !== pageIndex('confession') || event.pointerType === 'touch') return
  const flower = document.querySelector('.confession-lisianthus')
  if (!flower) return
  const bounds = flower.getBoundingClientRect()
  const horizontalGap = Math.max(bounds.left - event.clientX, 0, event.clientX - bounds.right)
  const verticalGap = Math.max(bounds.top - event.clientY, 0, event.clientY - bounds.bottom)
  const isNear = Math.hypot(horizontalGap, verticalGap) < 28
  if (flower.classList.contains('is-near') !== isNear) flower.classList.toggle('is-near', isNear)
}
function onLaterPointer(event) {
  const button = event.target.closest('#later-button')
  if (!button || currentPage.value !== pageIndex('reply')) return
  if (event.relatedTarget && button.contains(event.relatedTarget)) return
  moveLaterButton(button)
}
function onLaterAttempt(event) {
  const button = event.target.closest('#later-button')
  if (!button || currentPage.value !== pageIndex('reply')) return
  if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return
  event.preventDefault()
  event.stopImmediatePropagation()
  moveLaterButton(button)
}
watch(currentPage, (page) => {
  if (page !== pageIndex('confession')) document.querySelector('.confession-lisianthus')?.classList.remove('is-near')
  const progress = document.querySelector('.step-progress')
  if (!progress) return
  progress.setAttribute('aria-valuenow', String(page + 1))
  progress.setAttribute('aria-valuemax', String(config.navigation.pages.length))
  progress.querySelectorAll('i').forEach((segment, index) => {
    segment.classList.toggle('done', index < page)
    segment.classList.toggle('current', index === page)
  })
  document.querySelectorAll('.step-sidebar-list button').forEach((button, index) => {
    button.classList.toggle('is-current', index === page)
    if (index === page) button.setAttribute('aria-current', 'step')
    else button.removeAttribute('aria-current')
  })
})
onMounted(() => {
  if (currentPage.value === pageIndex('cover')) {
    void toggleMusic()
    document.addEventListener('pointerdown', onFirstMusicInteraction, { once: true })
    document.addEventListener('keydown', onFirstMusicInteraction, { once: true })
  }
  document.addEventListener('click', handleClick)
  document.addEventListener('pointerover', onPosterDecorationPointerOver)
  document.addEventListener('pointermove', onLisianthusPointerMove, { passive: true })
  document.addEventListener('pointerover', onLaterPointer)
  document.addEventListener('pointerdown', onLaterAttempt, true)
  document.addEventListener('click', onLaterAttempt, true)
  document.addEventListener('keydown', onLaterAttempt, true)
  window.addEventListener('popstate', onHistory)
  window.addEventListener('keydown', onKey)
  updateCountdown()
  countdownTimer = window.setInterval(updateCountdown, 1000)
  const snow = document.querySelector('#snowfall')
  for (let index = 0; index < (window.matchMedia('(max-width: 700px)').matches ? 12 : 28); index += 1) {
    const flake = document.createElement('span')
    flake.className = 'snowflake'
    const glyph = document.createElement('span')
    glyph.className = 'snowflake-glyph'
    glyph.textContent = index % 5 === 0 ? '✦' : '❄'
    flake.append(glyph)
    flake.style.left = (Math.random() * 100) + '%'
    flake.style.setProperty('--size', (6 + Math.random() * 10) + 'px')
    flake.style.setProperty('--opacity', (0.22 + Math.random() * 0.48).toString())
    flake.style.setProperty('--duration', (9 + Math.random() * 16) + 's')
    flake.style.setProperty('--delay', (-Math.random() * 22) + 's')
    flake.style.setProperty('--drift', (-50 + Math.random() * 100) + 'px')
    flake.style.setProperty('--sway-left', (-5 - Math.random() * 16) + 'px')
    flake.style.setProperty('--sway-right', (5 + Math.random() * 16) + 'px')
    flake.style.setProperty('--sway-duration', (2.8 + Math.random() * 3.2) + 's')
    snow.append(flake)
  }
})
onUnmounted(() => {
  window.clearTimeout(flowerPetalTimer)
  window.clearTimeout(flowerNodTimer)
  stopGiftBellSound?.()
  window.clearTimeout(ticketPunchTimer)
  stopTreeLightingSound?.()
  document.removeEventListener('pointerdown', onFirstMusicInteraction)
  document.removeEventListener('keydown', onFirstMusicInteraction)
  stopMusic?.()
  document.removeEventListener('click', handleClick)
  document.removeEventListener('pointerover', onPosterDecorationPointerOver)
  document.removeEventListener('pointermove', onLisianthusPointerMove)
  document.removeEventListener('pointerover', onLaterPointer)
  document.removeEventListener('pointerdown', onLaterAttempt, true)
  document.removeEventListener('click', onLaterAttempt, true)
  document.removeEventListener('keydown', onLaterAttempt, true)
  window.removeEventListener('popstate', onHistory)
  window.removeEventListener('keydown', onKey)
  window.clearInterval(countdownTimer)
  window.clearTimeout(envelopeTimer)
  stopFireworks()
})
</script>


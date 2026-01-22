

var tl = gsap.timeline({
    scrollTrigger: {
        trigger: '.two',
        start: '0% 95%',  // Melhor sintaxe para definição de início
        end: '70% 50%',   // Melhor controle sobre o fim da animação
        scrub: true,
    },
});

tl.to(
    '#fanta',
    {
        top: '120%',  // Mudando % para vh para melhor comportamento responsivo
        left: '0%',
    },
    'orange'
);

tl.to(
    '#laranja-cortada',
    {
        top: '160vh',  // Usando vh para melhor controle da posição
        left: '23%',
    },
    'orange'
);

tl.to(
    '#laranja',
    {
        width: '15%',
        top: '160%',
        right: '10%',
    },
    'orange'
);

tl.to(
    '#folha',
    {
        top: '110%',
        rotate: '530deg',
        left: '70%',
    },
    'orange'
);

tl.to(
    '#folha2',
    {
        top: '110%',
        rotate: '530deg',
        left: '0%',
    },
    'orange'
);

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: '.three',
        start: '0% 95%',  // Melhor sintaxe para definição de início
        end: '20% 50%',   // Melhor controle sobre o fim da animação
        scrub: true,
    },
});

tl2.from(
    '.lemon1',
    {
        rotate:'-90deg',
        left:'-100%',
        top:'110%',
    },
    'ca'
);

tl2.from(
    '#cocacola',
    {
        rotate: '-90deg',
        top: '110%',
        left: '-100%',
    },
    'ca'
);

tl2.from(
    '.lemon2',
    {
        rotate: '90deg',
        left: '100%',
        top: '110%',
    },
    'ca'
);

tl2.from(
    '#pepsi',
    {
        rotate: '90deg',
        left: '100%',
        top: '110%',
    },
    'ca'
);

tl2.to(
    '#laranja-cortada',
    {
        with: '18%',
        left: '42%',
        top: '204%',
    },
    'ca'
);

tl2.to(
    '#fanta',
    {
        width: '35%',
        left: '33%',
        top: '210%',
    },
    'ca'
);

require("./index.css");
var $kmRPR$reactjsxruntime = require("react/jsx-runtime");
var $kmRPR$react = require("react");
var $kmRPR$reactdomclient = require("react-dom/client");
var $kmRPR$reactrouterdom = require("react-router-dom");
var $kmRPR$emailjsbrowser = require("@emailjs/browser");
var $kmRPR$reacticonsfa = require("react-icons/fa");


function $parcel$interopDefault(a) {
  return a && a.__esModule ? a.default : a;
}










const $11b081a7575bcc9d$var$Navbar = ()=>{
    const [isMenuOpen, setIsMenuOpen] = (0, $kmRPR$react.useState)(false);
    const location = (0, $kmRPR$reactrouterdom.useLocation)();
    const isActive = (path)=>location.pathname === path;
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("nav", {
        className: "fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-pink-100",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "flex justify-between items-center h-16 md:h-20",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)((0, $kmRPR$reactrouterdom.Link), {
                            to: "/",
                            className: "flex items-center space-x-3",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                        className: "text-white text-lg md:text-2xl font-bold",
                                        children: "\u2696\uFE0F"
                                    })
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                    className: "text-lg md:text-2xl font-black text-gray-900",
                                    children: "GABRIELA SCHIAVI"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "hidden md:flex items-center space-x-8",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                    to: "/",
                                    className: `font-semibold transition-colors ${isActive('/') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'}`,
                                    children: "IN\xcdCIO"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                    to: "/servicos",
                                    className: `font-semibold transition-colors ${isActive('/servicos') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'}`,
                                    children: "SERVI\xc7OS"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                    to: "/sobre",
                                    className: `font-semibold transition-colors ${isActive('/sobre') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'}`,
                                    children: "SOBRE"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                    to: "/contato",
                                    className: `font-semibold transition-colors ${isActive('/contato') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'}`,
                                    children: "CONTATO"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                    to: "/conteudos",
                                    className: `font-semibold transition-colors ${isActive('/conteudos') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'}`,
                                    children: "CONTE\xdaDOS"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                    to: "/area-cliente",
                                    className: "bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg",
                                    children: "\xc1REA DO CLIENTE"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                            onClick: ()=>setIsMenuOpen(!isMenuOpen),
                            className: "md:hidden p-2 rounded-md text-gray-700 hover:text-pink-600 focus:outline-none",
                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("svg", {
                                className: "w-6 h-6",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: isMenuOpen ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M6 18L18 6M6 6l12 12"
                                }) : /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M4 6h16M4 12h16M4 18h16"
                                })
                            })
                        })
                    ]
                }),
                isMenuOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "md:hidden bg-white border-t border-pink-100",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "px-2 pt-2 pb-3 space-y-1",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                to: "/",
                                className: `block px-3 py-2 rounded-md font-semibold ${isActive('/') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'}`,
                                onClick: ()=>setIsMenuOpen(false),
                                children: "IN\xcdCIO"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                to: "/servicos",
                                className: `block px-3 py-2 rounded-md font-semibold ${isActive('/servicos') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'}`,
                                onClick: ()=>setIsMenuOpen(false),
                                children: "SERVI\xc7OS"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                to: "/sobre",
                                className: `block px-3 py-2 rounded-md font-semibold ${isActive('/sobre') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'}`,
                                onClick: ()=>setIsMenuOpen(false),
                                children: "SOBRE"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                to: "/contato",
                                className: `block px-3 py-2 rounded-md font-semibold ${isActive('/contato') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'}`,
                                onClick: ()=>setIsMenuOpen(false),
                                children: "CONTATO"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                to: "/conteudos",
                                className: `block px-3 py-2 rounded-md font-semibold ${isActive('/conteudos') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'}`,
                                onClick: ()=>setIsMenuOpen(false),
                                children: "CONTE\xdaDOS"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                to: "/area-cliente",
                                className: "block px-3 py-2 rounded-md font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-400 hover:to-rose-400",
                                onClick: ()=>setIsMenuOpen(false),
                                children: "\xc1REA DO CLIENTE"
                            })
                        ]
                    })
                })
            ]
        })
    });
};
var $11b081a7575bcc9d$export$2e2bcd8739ae039 = $11b081a7575bcc9d$var$Navbar;





const $473dc642e51598fe$var$Footer = ()=>{
    const openWhatsApp = (message)=>{
        const whatsappUrl = `https://wa.me/5511991163529?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("footer", {
        className: "bg-gradient-to-br from-gray-900 via-pink-900 to-rose-900 text-white py-16",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "grid md:grid-cols-4 gap-16",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "flex flex-col h-full",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "flex items-center space-x-3 mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                            className: "w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center",
                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                className: "text-white text-2xl font-bold",
                                                children: "\u2696\uFE0F"
                                            })
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                            className: "text-2xl font-black",
                                            children: "GABRIELA SCHIAVI"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                    className: "text-gray-300 leading-relaxed mb-6 flex-grow",
                                    children: "Advocacia especializada em direito trabalhista com foco em atendimento humanizado e \xe9tica profissional."
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "flex space-x-4",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                            onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de uma consulta."),
                                            className: "bg-green-500 hover:bg-green-400 text-white p-3 rounded-full hover:scale-110 transition-all duration-300",
                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("svg", {
                                                className: "w-5 h-5",
                                                fill: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("path", {
                                                    d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
                                                })
                                            })
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("a", {
                                            href: "https://www.instagram.com/dra.gabrielaschiavi?igsh=MXZnZ3YzZGlnZHZ6cQ==",
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-3 rounded-full hover:scale-110 transition-all duration-300",
                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("svg", {
                                                className: "w-5 h-5",
                                                fill: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("path", {
                                                    d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                                                })
                                            })
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("a", {
                                            href: "mailto:atendimento@gabrielaschiavi.adv.br",
                                            className: "bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full hover:scale-110 transition-all duration-300",
                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("svg", {
                                                className: "w-5 h-5",
                                                fill: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("path", {
                                                    d: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
                                                })
                                            })
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("a", {
                                            href: "https://www.linkedin.com/in/gabrielapachecocamargo/",
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-full hover:scale-110 transition-all duration-300",
                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("svg", {
                                                className: "w-5 h-5",
                                                fill: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("path", {
                                                    d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                                                })
                                            })
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "flex flex-col h-full",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                    className: "font-black text-xl mb-6 text-pink-300",
                                    children: "SERVI\xc7OS"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("ul", {
                                    className: "space-y-3 text-gray-300",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                            className: "hover:text-pink-300 transition-colors cursor-pointer",
                                            onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de saber sobre consulta trabalhista."),
                                            children: "Consulta Trabalhista"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                            className: "hover:text-pink-300 transition-colors cursor-pointer",
                                            onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de falar sobre rescis\xe3o de contrato."),
                                            children: "Rescis\xe3o de Contrato"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                            className: "hover:text-pink-300 transition-colors cursor-pointer",
                                            onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de saber sobre horas extras."),
                                            children: "Horas Extras"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                            className: "hover:text-pink-300 transition-colors cursor-pointer",
                                            onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de falar sobre ass\xe9dio moral."),
                                            children: "Ass\xe9dio Moral"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                            className: "hover:text-pink-300 transition-colors cursor-pointer",
                                            onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de falar sobre acidentes de trabalho."),
                                            children: "Acidentes de Trabalho"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                            className: "hover:text-pink-300 transition-colors cursor-pointer",
                                            onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de falar sobre FGTS e INSS."),
                                            children: "FGTS e INSS"
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "flex flex-col h-full",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                    className: "font-black text-xl mb-6 text-pink-300",
                                    children: "CONTATO"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("ul", {
                                    className: "space-y-3 text-gray-300",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("li", {
                                            className: "flex items-center space-x-2",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-pink-300",
                                                    children: "\uD83D\uDCDE"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    children: "(11) 99116-3529"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("li", {
                                            className: "flex items-start space-x-2",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-pink-300 mt-1",
                                                    children: "\uD83D\uDCE7"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "break-all",
                                                    children: "atendimento@gabrielaschiavi.adv.br"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("li", {
                                            className: "flex items-center space-x-2",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-pink-300",
                                                    children: "\uD83D\uDCCD"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    children: "S\xe3o Paulo - SP"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("li", {
                                            className: "flex items-center space-x-2",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-pink-300",
                                                    children: "\u23F0"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    children: "Atendimento 24/7"
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "flex flex-col h-full",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                    className: "font-black text-xl mb-6 text-pink-300",
                                    children: "INFORMA\xc7\xd5ES"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("ul", {
                                    className: "space-y-3 text-gray-300",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("li", {
                                            className: "flex items-center space-x-2",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-pink-300",
                                                    children: "\u2696\uFE0F"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    children: "OAB/SP 521.878"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("li", {
                                            className: "flex items-center space-x-2",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-pink-300",
                                                    children: "\uD83C\uDF93"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    children: "Especialista em Direito do Trabalho"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                                to: "/privacy-policy",
                                                className: "hover:text-pink-300 transition-colors",
                                                children: "Pol\xedtica de Privacidade"
                                            })
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                                to: "/terms-of-service",
                                                className: "hover:text-pink-300 transition-colors",
                                                children: "Termos de Uso"
                                            })
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                                to: "/area-cliente",
                                                className: "hover:text-pink-300 transition-colors font-semibold",
                                                children: "\xc1rea do Cliente"
                                            })
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "border-t border-gray-700 mt-12 pt-8",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "flex flex-col md:flex-row justify-between items-center",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                className: "text-center md:text-left mb-4 md:mb-0",
                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                    className: "text-gray-400",
                                    children: "\xa9 2025 Gabriela Schiavi \u2013 Todos os direitos reservados."
                                })
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                className: "flex space-x-6",
                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                    onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de uma consulta inicial."),
                                    className: "bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105",
                                    children: "CONSULTE AGORA"
                                })
                            })
                        ]
                    })
                })
            ]
        })
    });
};
var $473dc642e51598fe$export$2e2bcd8739ae039 = $473dc642e51598fe$var$Footer;






const $b713296700f8fa16$var$HeroCarousel = ()=>{
    const [currentSlide, setCurrentSlide] = (0, $kmRPR$react.useState)(0);
    const slides = [
        {
            id: 1,
            image: '/gabriela-schiavi.jpg',
            title: 'GABRIELA SCHIAVI',
            subtitle: 'Advocacia Trabalhista',
            description: "Seus direitos trabalhistas em boas m\xe3os. Atendimento humanizado e especializado.",
            ctaText: 'CONSULTE AGORA',
            ctaLink: "https://wa.me/5511991163529?text=Ol\xe1! Gostaria de uma consulta trabalhista.",
            overlayColor: 'from-pink-900/60 to-rose-900/60'
        },
        {
            id: 2,
            image: '/gabriela-schiavi.jpg',
            title: 'HORAS EXTRAS',
            subtitle: 'Direitos Trabalhistas',
            description: "C\xe1lculo e cobran\xe7a de horas extras n\xe3o pagas ou pagas incorretamente.",
            ctaText: 'SAIBA MAIS',
            ctaLink: "https://wa.me/5511991163529?text=Ol\xe1! Gostaria de saber sobre horas extras.",
            overlayColor: 'from-rose-900/60 to-pink-800/60'
        },
        {
            id: 3,
            image: '/gabriela-schiavi.jpg',
            title: "RESCIS\xc3O DE CONTRATO",
            subtitle: 'Assessoria Completa',
            description: "Assessoria completa em processos de demiss\xe3o, garantindo todos os seus direitos.",
            ctaText: 'CONSULTE',
            ctaLink: "https://wa.me/5511991163529?text=Ol\xe1! Gostaria de falar sobre rescis\xe3o de contrato.",
            overlayColor: 'from-pink-800/60 to-rose-800/60'
        },
        {
            id: 4,
            image: '/gabriela-schiavi.jpg',
            title: "ASS\xc9DIO MORAL",
            subtitle: "Prote\xe7\xe3o Trabalhista",
            description: "Prote\xe7\xe3o contra ass\xe9dio moral no ambiente de trabalho com medidas preventivas.",
            ctaText: 'PROTEJA-SE',
            ctaLink: "https://wa.me/5511991163529?text=Ol\xe1! Gostaria de falar sobre ass\xe9dio moral.",
            overlayColor: 'from-rose-800/60 to-pink-700/60'
        }
    ];
    (0, $kmRPR$react.useEffect)(()=>{
        const timer = setInterval(()=>{
            setCurrentSlide((prev)=>(prev + 1) % slides.length);
        }, 5000);
        return ()=>clearInterval(timer);
    }, [
        slides.length
    ]);
    const openWhatsApp = (link)=>{
        console.log('WhatsApp clicked:', link);
        window.open(link, '_blank');
    };
    const handleSlideChange = (index)=>{
        console.log('Slide changed to:', index);
        setCurrentSlide(index);
    };
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
        className: "relative h-[80vh] md:h-[85vh] lg:h-[90vh] overflow-hidden",
        children: [
            slides.map((slide, index)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: `absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`,
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                            className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
                            style: {
                                backgroundImage: `url(${slide.image})`
                            },
                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                className: "absolute inset-0 bg-gradient-to-br from-pink-900 via-rose-900 to-pink-800"
                            })
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                            className: `absolute inset-0 bg-gradient-to-r ${slide.overlayColor}`
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                            className: "relative z-10 flex items-center justify-center h-full px-4",
                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "text-center text-white max-w-4xl",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "mb-6 md:mb-8",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h1", {
                                                className: "text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black mb-2 md:mb-4 tracking-tight leading-tight",
                                                children: slide.title
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                className: "text-lg sm:text-xl md:text-2xl lg:text-4xl font-bold mb-4 md:mb-6 text-pink-200",
                                                children: slide.subtitle
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                className: "text-sm sm:text-base md:text-xl lg:text-2xl mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed",
                                                children: slide.description
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>openWhatsApp(slide.ctaLink),
                                        className: "bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold text-sm sm:text-base md:text-xl lg:text-2xl px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-pink-500/50",
                                        children: slide.ctaText
                                    })
                                ]
                            })
                        })
                    ]
                }, slide.id)),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 md:space-x-4 z-30",
                children: slides.map((_, index)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                        onClick: ()=>handleSlideChange(index),
                        className: `w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 cursor-pointer ${index === currentSlide ? 'bg-pink-400 scale-125' : 'bg-white/50 hover:bg-white/75'}`
                    }, index))
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                onClick: ()=>handleSlideChange((currentSlide - 1 + slides.length) % slides.length),
                className: "absolute left-2 md:left-8 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white text-2xl md:text-4xl w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 z-30 cursor-pointer",
                children: "\u2039"
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                onClick: ()=>handleSlideChange((currentSlide + 1) % slides.length),
                className: "absolute right-2 md:right-8 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white text-2xl md:text-4xl w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 z-30 cursor-pointer",
                children: "\u203A"
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "absolute top-4 md:top-8 left-4 md:left-8 z-20",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "flex items-center space-x-2 md:space-x-3",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                            className: "w-8 h-8 md:w-12 md:h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center",
                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                className: "text-white text-lg md:text-2xl font-bold",
                                children: "\u2696\uFE0F"
                            })
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                            className: "text-white text-sm md:text-2xl font-bold",
                            children: "GABRIELA SCHIAVI"
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "absolute top-4 md:top-8 right-4 md:right-8 z-20 text-white text-right",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "text-xs md:text-sm",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                            className: "font-semibold",
                            children: "(11) 99116-3529"
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                            className: "text-pink-200",
                            children: "Atendimento 24/7"
                        })
                    ]
                })
            })
        ]
    });
};
var $b713296700f8fa16$export$2e2bcd8739ae039 = $b713296700f8fa16$var$HeroCarousel;





const $bb1c531d09a0162c$var$ServicesPreview = ()=>{
    const services = [
        {
            id: 1,
            title: 'HORAS EXTRAS',
            description: "C\xe1lculo e cobran\xe7a de horas extras n\xe3o pagas.",
            icon: "\u23F0",
            color: 'from-pink-500 to-rose-500'
        },
        {
            id: 2,
            title: "RESCIS\xc3O DE CONTRATO",
            description: "Assessoria completa em processos de demiss\xe3o.",
            icon: "\uD83D\uDCCB",
            color: 'from-rose-500 to-pink-600'
        },
        {
            id: 3,
            title: "ASS\xc9DIO MORAL",
            description: "Prote\xe7\xe3o contra ass\xe9dio moral no trabalho.",
            icon: "\uD83D\uDEE1\uFE0F",
            color: 'from-pink-600 to-rose-600'
        }
    ];
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("section", {
        className: "py-8 md:py-12 bg-gradient-to-br from-gray-50 to-pink-50",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "text-center mb-8 md:mb-10",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                            className: "text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 tracking-tight text-gray-900",
                            children: "SERVI\xc7OS"
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                            className: "text-lg md:text-xl text-pink-600 font-bold mb-6",
                            children: "Direitos Trabalhistas"
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                            className: "text-gray-600 max-w-2xl mx-auto",
                            children: "Ofere\xe7o consultoria e representa\xe7\xe3o especializada em temas trabalhistas"
                        })
                    ]
                }),
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "grid md:grid-cols-3 gap-6 mb-8",
                    children: services.map((service)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl p-6 md:p-8 hover:transform hover:scale-105 transition-all duration-500 border border-pink-100",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: `absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "relative z-10",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                            className: "text-4xl md:text-5xl mb-4 text-center",
                                            children: service.icon
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                            className: "text-xl md:text-2xl font-black mb-3 text-center tracking-tight text-gray-800",
                                            children: service.title
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-gray-600 text-center leading-relaxed mb-6",
                                            children: service.description
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "absolute inset-0 border-2 border-pink-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                                })
                            ]
                        }, service.id))
                }),
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "text-center",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                        to: "/servicos",
                        className: "inline-block bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl",
                        children: "VER TODOS OS SERVI\xc7OS"
                    })
                })
            ]
        })
    });
};
var $bb1c531d09a0162c$export$2e2bcd8739ae039 = $bb1c531d09a0162c$var$ServicesPreview;





const $b3e88ed70aa27ded$var$ContactPreview = ()=>{
    const openWhatsApp = (message)=>{
        const whatsappUrl = `https://wa.me/5511991163529?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("section", {
        className: "py-8 md:py-12 bg-gradient-to-br from-pink-500 to-rose-500",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                        className: "text-3xl md:text-5xl lg:text-6xl font-black mb-6 text-white",
                        children: "PRECISA DE AJUDA?"
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                        className: "text-xl md:text-2xl text-white mb-8 font-semibold",
                        children: "Entre em contato agora mesmo e tire suas d\xfavidas"
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mb-8",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de uma consulta inicial."),
                                className: "bg-white text-pink-600 font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-2xl",
                                children: "FALE CONOSCO"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                to: "/contato",
                                className: "bg-pink-600 hover:bg-pink-700 text-white font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-white",
                                children: "VER CONTATOS"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "grid md:grid-cols-3 gap-8 text-white",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: "text-3xl mb-2",
                                        children: "\uD83D\uDCDE"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "font-semibold",
                                        children: "(11) 99116-3529"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "text-pink-200",
                                        children: "Atendimento 24/7"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: "text-3xl mb-2",
                                        children: "\uD83D\uDCE7"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "font-semibold",
                                        children: "atendimento@gabrielaschiavi.adv.br"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "text-pink-200",
                                        children: "Email profissional"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: "text-3xl mb-2",
                                        children: "\uD83D\uDCCD"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "font-semibold",
                                        children: "S\xe3o Paulo - SP"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "text-pink-200",
                                        children: "Atendimento presencial"
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        })
    });
};
var $b3e88ed70aa27ded$export$2e2bcd8739ae039 = $b3e88ed70aa27ded$var$ContactPreview;


const $dfcf8d9102c0c5ae$var$HomePage = ()=>{
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
        className: "min-h-screen bg-white",
        children: [
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $b713296700f8fa16$export$2e2bcd8739ae039), {}),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $bb1c531d09a0162c$export$2e2bcd8739ae039), {}),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $b3e88ed70aa27ded$export$2e2bcd8739ae039), {})
        ]
    });
};
var $dfcf8d9102c0c5ae$export$2e2bcd8739ae039 = $dfcf8d9102c0c5ae$var$HomePage;







const $f2d9b3d99a467df3$var$ServicesSection = ()=>{
    const services = [
        {
            id: 1,
            title: 'HORAS EXTRAS',
            description: "C\xe1lculo e cobran\xe7a de horas extras n\xe3o pagas ou pagas incorretamente.",
            icon: "\u23F0",
            color: 'from-pink-500 to-rose-500',
            whatsappMessage: "Ol\xe1! Gostaria de saber sobre horas extras."
        },
        {
            id: 2,
            title: "RESCIS\xc3O DE CONTRATO",
            description: "Assessoria completa em processos de demiss\xe3o, garantindo todos os seus direitos.",
            icon: "\uD83D\uDCCB",
            color: 'from-rose-500 to-pink-600',
            whatsappMessage: "Ol\xe1! Gostaria de falar sobre rescis\xe3o de contrato."
        },
        {
            id: 3,
            title: "ASS\xc9DIO MORAL",
            description: "Prote\xe7\xe3o contra ass\xe9dio moral no ambiente de trabalho com medidas preventivas.",
            icon: "\uD83D\uDEE1\uFE0F",
            color: 'from-pink-600 to-rose-600',
            whatsappMessage: "Ol\xe1! Gostaria de falar sobre ass\xe9dio moral."
        },
        {
            id: 4,
            title: 'ACIDENTES DE TRABALHO',
            description: "Direitos em casos de acidentes laborais e doen\xe7as ocupacionais.",
            icon: "\uD83C\uDFE5",
            color: 'from-rose-600 to-pink-700',
            whatsappMessage: "Ol\xe1! Gostaria de falar sobre acidentes de trabalho."
        },
        {
            id: 5,
            title: 'FGTS E INSS',
            description: "Regulariza\xe7\xe3o de contribui\xe7\xf5es previdenci\xe1rias e fundo de garantia.",
            icon: "\uD83D\uDCB0",
            color: 'from-pink-700 to-rose-700',
            whatsappMessage: "Ol\xe1! Gostaria de falar sobre FGTS e INSS."
        },
        {
            id: 6,
            title: 'CONSULTA TRABALHISTA',
            description: "Avalia\xe7\xe3o inicial do seu caso trabalhista com an\xe1lise completa dos seus direitos.",
            icon: "\u2696\uFE0F",
            color: 'from-rose-700 to-pink-800',
            whatsappMessage: "Ol\xe1! Gostaria de uma consulta trabalhista."
        }
    ];
    const openWhatsApp = (message)=>{
        const whatsappUrl = `https://wa.me/5511991163529?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("section", {
        className: "py-8 md:py-12 bg-gradient-to-br from-gray-50 to-pink-50 text-gray-900",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "text-center mb-8 md:mb-12",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                            className: "text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-4 md:mb-6 tracking-tight",
                            children: "SERVI\xc7OS"
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                            className: "text-lg sm:text-xl md:text-2xl lg:text-3xl text-pink-600 font-bold mb-6 md:mb-8",
                            children: "Direitos Trabalhistas"
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                            className: "text-sm sm:text-base md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed",
                            children: "Ofere\xe7o consultoria e representa\xe7\xe3o em temas trabalhistas com clareza, seriedade e foco no seu direito"
                        })
                    ]
                }),
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",
                    children: services.map((service)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl p-6 md:p-8 hover:transform hover:scale-105 transition-all duration-500 cursor-pointer border border-pink-100",
                            onClick: ()=>openWhatsApp(service.whatsappMessage),
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: `absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "relative z-10",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                            className: "text-4xl md:text-6xl mb-4 md:mb-6 text-center",
                                            children: service.icon
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                            className: "text-lg sm:text-xl md:text-2xl font-black mb-3 md:mb-4 text-center tracking-tight text-gray-800",
                                            children: service.title
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-gray-600 text-center leading-relaxed mb-6 md:mb-8 text-sm md:text-base",
                                            children: service.description
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                            className: "text-center",
                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                className: "bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold px-6 md:px-8 py-3 md:py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-pink-500/50 text-sm md:text-base",
                                                children: "CONSULTE AGORA"
                                            })
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "absolute inset-0 border-2 border-pink-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                                })
                            ]
                        }, service.id))
                }),
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "text-center mt-12 md:mt-20",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "bg-gradient-to-r from-pink-500 to-rose-500 p-8 md:p-12 rounded-3xl shadow-2xl",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                className: "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 md:mb-6",
                                children: "PRECISA DE AJUDA?"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                className: "text-base sm:text-lg md:text-xl text-white mb-6 md:mb-8 font-semibold",
                                children: "Entre em contato agora mesmo e tire suas d\xfavidas"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de uma consulta inicial."),
                                        className: "bg-white text-pink-600 font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-2xl",
                                        children: "FALE CONOSCO"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                        to: "/area-cliente",
                                        className: "bg-pink-600 hover:bg-pink-700 text-white font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-white",
                                        children: "\xc1REA DO CLIENTE"
                                    })
                                ]
                            })
                        ]
                    })
                })
            ]
        })
    });
};
var $f2d9b3d99a467df3$export$2e2bcd8739ae039 = $f2d9b3d99a467df3$var$ServicesSection;


const $d700ed84941ad7ba$var$ServicesPage = ()=>{
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
        className: "min-h-screen bg-white pt-20",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $f2d9b3d99a467df3$export$2e2bcd8739ae039), {})
    });
};
var $d700ed84941ad7ba$export$2e2bcd8739ae039 = $d700ed84941ad7ba$var$ServicesPage;




const $3b079115884f1993$var$AboutPage = ()=>{
    const [imageError, setImageError] = (0, $kmRPR$react.useState)(false);
    const [imageLoaded, setImageLoaded] = (0, $kmRPR$react.useState)(false);
    (0, $kmRPR$react.useEffect)(()=>{
        // Tentar carregar a imagem com diferentes caminhos
        const imagePaths = [
            '/gabriela-schiavi.jpg',
            './gabriela-schiavi.jpg',
            'gabriela-schiavi.jpg',
            '/images/gabriela-schiavi.jpg'
        ];
        let currentIndex = 0;
        const tryNextPath = ()=>{
            if (currentIndex >= imagePaths.length) {
                setImageError(true);
                return;
            }
            const testImage = new Image();
            testImage.onload = ()=>{
                setImageLoaded(true);
                setImageError(false);
            };
            testImage.onerror = ()=>{
                currentIndex++;
                tryNextPath();
            };
            testImage.src = imagePaths[currentIndex];
        };
        tryNextPath();
    }, []);
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
        className: "min-h-screen bg-white pt-20",
        children: [
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("section", {
                className: "py-8 md:py-12 bg-gradient-to-br from-pink-50 to-rose-50",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "grid md:grid-cols-2 gap-12 items-center",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "w-full h-80 sm:h-96 md:h-[500px] bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden relative",
                                        children: [
                                            !imageError && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("img", {
                                                src: "/gabriela-schiavi.jpg",
                                                alt: "Gabriela Schiavi",
                                                className: "w-full h-full object-cover object-center",
                                                loading: "eager",
                                                onError: ()=>setImageError(true),
                                                onLoad: ()=>{
                                                    setImageLoaded(true);
                                                    setImageError(false);
                                                },
                                                style: {
                                                    display: imageLoaded ? 'block' : 'none'
                                                }
                                            }),
                                            (imageError || !imageLoaded) && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "absolute inset-0 flex items-center justify-center text-white",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "text-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "text-6xl md:text-8xl mb-4",
                                                            children: "\u2696\uFE0F"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                            className: "text-2xl md:text-3xl font-bold mb-2",
                                                            children: "GABRIELA SCHIAVI"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-lg md:text-xl text-pink-200",
                                                            children: "Advocacia Trabalhista"
                                                        }),
                                                        !imageLoaded && !imageError && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-sm text-pink-200 mt-2",
                                                            children: "Carregando imagem..."
                                                        }),
                                                        imageError && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-sm text-pink-200 mt-2",
                                                            children: "Imagem n\xe3o encontrada"
                                                        })
                                                    ]
                                                })
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: "absolute -bottom-4 md:-bottom-6 -right-4 md:-right-6 bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-xl",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "text-center",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                    className: "text-xs md:text-sm text-gray-600",
                                                    children: "OAB/SP"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                    className: "text-lg md:text-2xl font-black text-pink-600",
                                                    children: "521.878"
                                                })
                                            ]
                                        })
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h1", {
                                        className: "text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight text-gray-900",
                                        children: "SOBRE MIM"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "text-lg md:text-xl text-pink-600 font-bold mb-8",
                                        children: "Advocacia Especializada em Direito do Trabalho"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "space-y-6 text-gray-700 text-lg leading-relaxed",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                children: "Sou Gabriela Schiavi, advogada especializada em Direito do Trabalho. Minha miss\xe3o \xe9 defender os direitos dos trabalhadores com \xe9tica, transpar\xeancia e dedica\xe7\xe3o, oferecendo atendimento humanizado e personalizado."
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                children: "Formada pela Universidade de Mogi das Cruzes (UMC), sou p\xf3s-graduada em Direito do Trabalho e Processo do Trabalho, com especializa\xe7\xe3o em Direito Previdenci\xe1rio."
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                children: "Atuo com foco em casos de horas extras, rescis\xe3o de contrato, ass\xe9dio moral, acidentes de trabalho, quest\xf5es relacionadas ao FGTS e INSS, e tamb\xe9m em Direito Previdenci\xe1rio."
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("section", {
                className: "py-8 md:py-12",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "text-center mb-8 md:mb-12",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                    className: "text-3xl md:text-5xl font-black mb-6 text-gray-900",
                                    children: "MEUS VALORES"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                    className: "text-xl text-gray-600 max-w-3xl mx-auto",
                                    children: "Compromisso com a excel\xeancia e dedica\xe7\xe3o total aos meus clientes"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "grid md:grid-cols-3 gap-8",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "text-center p-8 rounded-2xl bg-pink-50",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                            className: "text-4xl mb-4",
                                            children: "\u2696\uFE0F"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                            className: "text-2xl font-black mb-4 text-gray-900",
                                            children: "\xc9TICA"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-gray-600",
                                            children: "Atua\xe7\xe3o pautada na \xe9tica profissional e transpar\xeancia em todos os processos."
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "text-center p-8 rounded-2xl bg-rose-50",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                            className: "text-4xl mb-4",
                                            children: "\uD83E\uDD1D"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                            className: "text-2xl font-black mb-4 text-gray-900",
                                            children: "DEDICA\xc7\xc3O"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-gray-600",
                                            children: "Dedica\xe7\xe3o total a cada caso, tratando cada cliente com aten\xe7\xe3o personalizada."
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "text-center p-8 rounded-2xl bg-pink-50",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                            className: "text-4xl mb-4",
                                            children: "\uD83C\uDFAF"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                            className: "text-2xl font-black mb-4 text-gray-900",
                                            children: "RESULTADO"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-gray-600",
                                            children: "Foco em resultados efetivos e na satisfa\xe7\xe3o completa dos meus clientes."
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                })
            })
        ]
    });
};
var $3b079115884f1993$export$2e2bcd8739ae039 = $3b079115884f1993$var$AboutPage;







const $d032c5755b8ab32b$var$ContactSection = ()=>{
    const [formData, setFormData] = (0, $kmRPR$react.useState)({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = (0, $kmRPR$react.useState)(false);
    const [submitStatus, setSubmitStatus] = (0, $kmRPR$react.useState)('idle');
    // Inicializar EmailJS
    (0, $kmRPR$react.useEffect)(()=>{
        (0, ($parcel$interopDefault($kmRPR$emailjsbrowser))).init("YOUR_PUBLIC_KEY"); // Você vai substituir pela sua chave
    }, []);
    const formatPhone = (value)=>{
        const numbers = value.replace(/\D/g, '');
        if (numbers.length <= 11) {
            if (numbers.length === 11) return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            else if (numbers.length === 10) return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        }
        return value;
    };
    const handleInputChange = (e)=>{
        const { name: name, value: value } = e.target;
        let formattedValue = value;
        if (name === 'phone') formattedValue = formatPhone(value);
        setFormData((prev)=>({
                ...prev,
                [name]: formattedValue
            }));
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');
        try {
            // Enviar via EmailJS
            const result = await (0, ($parcel$interopDefault($kmRPR$emailjsbrowser))).send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
                from_name: formData.name,
                from_email: formData.email,
                from_phone: formData.phone,
                subject: formData.subject,
                message: formData.message,
                to_email: 'atendimento@gabrielaschiavi.adv.br'
            }, 'YOUR_PUBLIC_KEY' // Substitua pela sua Public Key
            );
            if (result.status === 200) {
                setSubmitStatus('success');
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: ''
                });
                // Mostrar mensagem de sucesso por 5 segundos
                setTimeout(()=>{
                    setSubmitStatus('idle');
                }, 5000);
            }
        } catch (error) {
            console.error('Erro ao enviar email:', error);
            setSubmitStatus('error');
            // Mostrar mensagem de erro por 5 segundos
            setTimeout(()=>{
                setSubmitStatus('idle');
            }, 5000);
        } finally{
            setIsSubmitting(false);
        }
    };
    const openWhatsApp = (message)=>{
        const whatsappUrl = `https://wa.me/5511991163529?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("section", {
        className: "py-8 md:py-12 bg-gradient-to-br from-gray-50 to-pink-50 text-gray-900",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "text-center mb-8 md:mb-12",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                            className: "text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-4 md:mb-6 tracking-tight",
                            children: "CONTATO"
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                            className: "text-lg sm:text-xl md:text-2xl lg:text-3xl text-pink-600 font-bold mb-6 md:mb-8",
                            children: "Entre em Contato"
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                            className: "text-sm sm:text-base md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed",
                            children: "Estou aqui para ajudar voc\xea com seus direitos trabalhistas. Entre em contato e tire suas d\xfavidas."
                        })
                    ]
                }),
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "grid lg:grid-cols-2 gap-12 md:gap-16",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "space-y-8",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                            className: "text-2xl sm:text-3xl md:text-4xl font-black mb-6 text-gray-800",
                                            children: "Informa\xe7\xf5es de Contato"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed mb-8",
                                            children: "Atendimento humanizado e especializado para resolver suas quest\xf5es trabalhistas."
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "space-y-6",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-lg",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                    className: "w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-white text-xl",
                                                        children: "\uD83D\uDCDE"
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                            className: "font-bold text-gray-800 text-sm sm:text-base md:text-lg",
                                                            children: "Telefone"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-pink-600 font-semibold text-sm sm:text-base md:text-lg",
                                                            children: "(11) 99116-3529"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-gray-500 text-xs sm:text-sm",
                                                            children: "Atendimento 24/7"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-lg",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                    className: "w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-white text-xl",
                                                        children: "\uD83D\uDCE7"
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                            className: "font-bold text-gray-800 text-sm sm:text-base md:text-lg",
                                                            children: "Email"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-pink-600 font-semibold text-sm sm:text-base md:text-lg",
                                                            children: "atendimento@gabrielaschiavi.adv.br"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-gray-500 text-xs sm:text-sm",
                                                            children: "Resposta em at\xe9 24h"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-lg",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                    className: "w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-white text-xl",
                                                        children: "\uD83D\uDCCD"
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                            className: "font-bold text-gray-800 text-sm sm:text-base md:text-lg",
                                                            children: "Localiza\xe7\xe3o"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-pink-600 font-semibold text-sm sm:text-base md:text-lg",
                                                            children: "S\xe3o Paulo - SP"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-gray-500 text-xs sm:text-sm",
                                                            children: "Atendimento presencial e online"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-lg",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                    className: "w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-white text-xl",
                                                        children: "\u2696\uFE0F"
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                            className: "font-bold text-gray-800 text-sm sm:text-base md:text-lg",
                                                            children: "OAB"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-pink-600 font-semibold text-sm sm:text-base md:text-lg",
                                                            children: "OAB/SP 521.878"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                            className: "text-gray-500 text-xs sm:text-sm",
                                                            children: "Especialista em Direito do Trabalho"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "pt-6",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                            className: "font-bold text-gray-800 text-lg sm:text-xl md:text-2xl mb-4",
                                            children: "Redes Sociais"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex space-x-4",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("a", {
                                                    href: "https://www.instagram.com/dra.gabrielaschiavi?igsh=MXZnZ3YzZGlnZHZ6cQ==",
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    className: "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-3 rounded-xl hover:scale-110 transition-all duration-300 shadow-lg",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("svg", {
                                                        className: "w-6 h-6",
                                                        fill: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("path", {
                                                            d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                                                        })
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("a", {
                                                    href: "https://www.linkedin.com/in/gabrielapachecocamargo/",
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    className: "bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-xl hover:scale-110 transition-all duration-300 shadow-lg",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("svg", {
                                                        className: "w-6 h-6",
                                                        fill: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("path", {
                                                            d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                                                        })
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                    onClick: ()=>openWhatsApp("Ol\xe1! Gostaria de uma consulta inicial."),
                                                    className: "bg-green-500 hover:bg-green-400 text-white p-3 rounded-xl hover:scale-110 transition-all duration-300 shadow-lg",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("svg", {
                                                        className: "w-6 h-6",
                                                        fill: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("path", {
                                                            d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
                                                        })
                                                    })
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "bg-white rounded-3xl shadow-2xl p-6 md:p-8",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                    className: "text-2xl sm:text-3xl md:text-4xl font-black mb-6 text-gray-800",
                                    children: "Envie sua Mensagem"
                                }),
                                submitStatus === 'success' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-xl",
                                    children: "\u2705 Mensagem enviada com sucesso! Entraremos em contato em breve."
                                }),
                                submitStatus === 'error' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-xl",
                                    children: "\u274C Erro ao enviar mensagem. Tente novamente ou use o WhatsApp."
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("form", {
                                    onSubmit: handleSubmit,
                                    className: "space-y-6",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "grid sm:grid-cols-2 gap-6",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                            className: "block text-sm font-bold text-gray-700 mb-2",
                                                            children: "Nome Completo *"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                            type: "text",
                                                            name: "name",
                                                            value: formData.name,
                                                            onChange: handleInputChange,
                                                            required: true,
                                                            disabled: isSubmitting,
                                                            className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100",
                                                            placeholder: "Seu nome completo"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                            className: "block text-sm font-bold text-gray-700 mb-2",
                                                            children: "Email *"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                            type: "email",
                                                            name: "email",
                                                            value: formData.email,
                                                            onChange: handleInputChange,
                                                            required: true,
                                                            disabled: isSubmitting,
                                                            className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100",
                                                            placeholder: "seu@email.com"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "grid sm:grid-cols-2 gap-6",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                            className: "block text-sm font-bold text-gray-700 mb-2",
                                                            children: "Telefone"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                            type: "tel",
                                                            name: "phone",
                                                            value: formData.phone,
                                                            onChange: handleInputChange,
                                                            disabled: isSubmitting,
                                                            className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100",
                                                            placeholder: "(11) 99999-9999"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                            className: "block text-sm font-bold text-gray-700 mb-2",
                                                            children: "Assunto *"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                            name: "subject",
                                                            value: formData.subject,
                                                            onChange: handleInputChange,
                                                            required: true,
                                                            disabled: isSubmitting,
                                                            className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                    value: "",
                                                                    children: "Selecione um assunto"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                    value: "Consulta Trabalhista",
                                                                    children: "Consulta Trabalhista"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                    value: "Horas Extras",
                                                                    children: "Horas Extras"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                    value: "Rescis\xe3o de Contrato",
                                                                    children: "Rescis\xe3o de Contrato"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                    value: "Ass\xe9dio Moral",
                                                                    children: "Ass\xe9dio Moral"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                    value: "Acidentes de Trabalho",
                                                                    children: "Acidentes de Trabalho"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                    value: "FGTS e INSS",
                                                                    children: "FGTS e INSS"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                    value: "Outro",
                                                                    children: "Outro"
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                    className: "block text-sm font-bold text-gray-700 mb-2",
                                                    children: "Mensagem *"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("textarea", {
                                                    name: "message",
                                                    value: formData.message,
                                                    onChange: handleInputChange,
                                                    required: true,
                                                    disabled: isSubmitting,
                                                    rows: 6,
                                                    className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 resize-none disabled:bg-gray-100",
                                                    placeholder: "Descreva sua situa\xe7\xe3o ou d\xfavida..."
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                            type: "submit",
                                            disabled: isSubmitting,
                                            className: "w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:transform-none shadow-lg hover:shadow-pink-500/50 text-lg disabled:cursor-not-allowed",
                                            children: isSubmitting ? 'ENVIANDO...' : 'ENVIAR MENSAGEM'
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "mt-6 text-center",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-sm text-gray-500",
                                            children: "* Campos obrigat\xf3rios"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-xs text-gray-400 mt-2",
                                            children: "\uD83D\uDCA1 Dica: Para resposta mais r\xe1pida, use o WhatsApp!"
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                })
            ]
        })
    });
};
var $d032c5755b8ab32b$export$2e2bcd8739ae039 = $d032c5755b8ab32b$var$ContactSection;


const $8d503844a62c48d5$var$ContactPage = ()=>{
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
        className: "min-h-screen bg-white pt-20",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $d032c5755b8ab32b$export$2e2bcd8739ae039), {})
    });
};
var $8d503844a62c48d5$export$2e2bcd8739ae039 = $8d503844a62c48d5$var$ContactPage;




const $d8982a02c359581e$var$PrivacyPolicy = ()=>{
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
        className: "min-h-screen bg-neutral-50 py-12",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
            className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",
            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "bg-white rounded-2xl shadow-lg p-8 md:p-12",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "text-center mb-12",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h1", {
                                className: "text-4xl font-bold text-neutral-800 mb-4",
                                children: "Pol\xedtica de Privacidade"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                className: "text-neutral-600",
                                children: "\xdaltima atualiza\xe7\xe3o: Dezembro 2024"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "prose prose-lg max-w-none text-neutral-700",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "1. Informa\xe7\xf5es Coletadas"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Coletamos informa\xe7\xf5es que voc\xea nos fornece diretamente, como nome, email, telefone e mensagens enviadas atrav\xe9s do formul\xe1rio de contato."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "2. Como Usamos Suas Informa\xe7\xf5es"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Utilizamos suas informa\xe7\xf5es para:"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("ul", {
                                        className: "list-disc pl-6 mb-4 space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Responder suas consultas e solicita\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Fornecer servi\xe7os jur\xeddicos"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Enviar comunica\xe7\xf5es relacionadas aos nossos servi\xe7os"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Melhorar nossos servi\xe7os e atendimento"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "3. Compartilhamento de Informa\xe7\xf5es"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "N\xe3o vendemos, alugamos ou compartilhamos suas informa\xe7\xf5es pessoais com terceiros, exceto quando necess\xe1rio para presta\xe7\xe3o de servi\xe7os jur\xeddicos ou quando exigido por lei."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "4. Seguran\xe7a"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Implementamos medidas de seguran\xe7a adequadas para proteger suas informa\xe7\xf5es pessoais contra acesso n\xe3o autorizado, altera\xe7\xe3o, divulga\xe7\xe3o ou destrui\xe7\xe3o."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "5. Seus Direitos"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Voc\xea tem o direito de:"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("ul", {
                                        className: "list-disc pl-6 mb-4 space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Acessar suas informa\xe7\xf5es pessoais"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Corrigir informa\xe7\xf5es imprecisas"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Solicitar a exclus\xe3o de suas informa\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Retirar o consentimento para o processamento"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "6. Cookies"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Utilizamos cookies para melhorar sua experi\xeancia no site. Voc\xea pode desativar os cookies nas configura\xe7\xf5es do seu navegador."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "7. Altera\xe7\xf5es na Pol\xedtica"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Podemos atualizar esta pol\xedtica periodicamente. Recomendamos que voc\xea revise regularmente esta p\xe1gina para se manter informado sobre nossas pr\xe1ticas de privacidade."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "8. Contato"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Se voc\xea tiver d\xfavidas sobre esta pol\xedtica de privacidade, entre em contato conosco:"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "bg-neutral-50 p-4 rounded-lg",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                className: "mb-2",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("strong", {
                                                        children: "Email:"
                                                    }),
                                                    " atendimento@gabrielaschiavi.adv.br"
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                className: "mb-2",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("strong", {
                                                        children: "Telefone:"
                                                    }),
                                                    " (11) 99116-3529"
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("strong", {
                                                        children: "Endere\xe7o:"
                                                    }),
                                                    " S\xe3o Paulo - SP"
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "text-center mt-12",
                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("a", {
                            href: "/",
                            className: "bg-gradient-to-r from-primary-500 to-rose-500 text-white px-8 py-3 rounded-full font-medium hover:from-primary-600 hover:to-rose-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                            children: "Voltar ao Site"
                        })
                    })
                ]
            })
        })
    });
};
var $d8982a02c359581e$export$2e2bcd8739ae039 = $d8982a02c359581e$var$PrivacyPolicy;




const $9244d8f60af44ba8$var$TermsOfService = ()=>{
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
        className: "min-h-screen bg-neutral-50 py-12",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
            className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",
            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "bg-white rounded-2xl shadow-lg p-8 md:p-12",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "text-center mb-12",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h1", {
                                className: "text-4xl font-bold text-neutral-800 mb-4",
                                children: "Termos de Uso"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                className: "text-neutral-600",
                                children: "\xdaltima atualiza\xe7\xe3o: Dezembro 2024"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "prose prose-lg max-w-none text-neutral-700",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "1. Aceita\xe7\xe3o dos Termos"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Ao acessar e usar este site, voc\xea concorda em cumprir e estar vinculado a estes Termos de Uso. Se voc\xea n\xe3o concordar com qualquer parte destes termos, n\xe3o deve usar nosso site."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "2. Uso do Site"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Este site \xe9 destinado para uso pessoal e n\xe3o comercial. Voc\xea concorda em:"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("ul", {
                                        className: "list-disc pl-6 mb-4 space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Usar o site apenas para fins legais"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "N\xe3o interferir no funcionamento do site"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "N\xe3o tentar acessar \xe1reas restritas do site"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("li", {
                                                children: "Fornecer informa\xe7\xf5es verdadeiras e precisas"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "3. Servi\xe7os Jur\xeddicos"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "As informa\xe7\xf5es contidas neste site s\xe3o fornecidas apenas para fins informativos e n\xe3o constituem aconselhamento jur\xeddico. Para obter aconselhamento jur\xeddico espec\xedfico, entre em contato conosco diretamente."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "4. Propriedade Intelectual"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Todo o conte\xfado deste site, incluindo textos, imagens, logotipos e design, \xe9 protegido por direitos autorais e outras leis de propriedade intelectual. \xc9 proibida a reprodu\xe7\xe3o sem autoriza\xe7\xe3o pr\xe9via."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "5. Limita\xe7\xe3o de Responsabilidade"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "N\xe3o nos responsabilizamos por danos diretos, indiretos, incidentais ou consequenciais decorrentes do uso ou impossibilidade de uso deste site ou dos servi\xe7os oferecidos."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "6. Links Externos"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Nosso site pode conter links para sites de terceiros. N\xe3o endossamos ou assumimos responsabilidade pelo conte\xfado desses sites externos."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "7. Modifica\xe7\xf5es"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Reservamo-nos o direito de modificar estes termos a qualquer momento. As altera\xe7\xf5es entrar\xe3o em vigor imediatamente ap\xf3s sua publica\xe7\xe3o no site."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "8. Lei Aplic\xe1vel"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Estes termos s\xe3o regidos pelas leis brasileiras. Qualquer disputa ser\xe1 resolvida nos tribunais competentes de S\xe3o Paulo, SP."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("section", {
                                className: "mb-8",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-semibold text-neutral-800 mb-4",
                                        children: "9. Contato"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "mb-4",
                                        children: "Se voc\xea tiver d\xfavidas sobre estes termos, entre em contato conosco:"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "bg-neutral-50 p-4 rounded-lg",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                className: "mb-2",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("strong", {
                                                        children: "Email:"
                                                    }),
                                                    " atendimento@gabrielaschiavi.adv.br"
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                className: "mb-2",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("strong", {
                                                        children: "Telefone:"
                                                    }),
                                                    " (11) 99116-3529"
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("strong", {
                                                        children: "Endere\xe7o:"
                                                    }),
                                                    " S\xe3o Paulo - SP"
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "text-center mt-12",
                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("a", {
                            href: "/",
                            className: "bg-gradient-to-r from-primary-500 to-rose-500 text-white px-8 py-3 rounded-full font-medium hover:from-primary-600 hover:to-rose-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                            children: "Voltar ao Site"
                        })
                    })
                ]
            })
        })
    });
};
var $9244d8f60af44ba8$export$2e2bcd8739ae039 = $9244d8f60af44ba8$var$TermsOfService;





// Configuração da API baseada no ambiente
// Determinar a URL base da API dinamicamente
const $1c107765b37ed233$var$getApiBaseUrl = ()=>{
    // Se não estiver no browser, usar produção por padrão
    if (typeof window === 'undefined') return 'https://gabs-api.gabrielaschi.workers.dev';
    const hostname = window.location.hostname;
    // Apenas em desenvolvimento local usar localhost
    if (hostname === 'localhost' || hostname === '127.0.0.1') return 'http://localhost:8787';
    // TODAS as outras situações usam o Worker do Cloudflare
    return 'https://gabs-api.gabrielaschi.workers.dev';
};
const $1c107765b37ed233$export$c3ee1e672e1e24e7 = $1c107765b37ed233$var$getApiBaseUrl();
const $1c107765b37ed233$export$e9ddf1da8d18d6f = (endpoint)=>{
    // Remove barra inicial se existir
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
    return `${$1c107765b37ed233$export$c3ee1e672e1e24e7}/${cleanEndpoint}`;
};
const $1c107765b37ed233$export$275d5db7d2747e8e = {
    headers: {
        'Content-Type': 'application/json',
        // Headers para desabilitar cache e forçar revalidação
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
    }
};
const $1c107765b37ed233$export$7f9256869ac7089d = async (endpoint, options = {})=>{
    const url = $1c107765b37ed233$export$e9ddf1da8d18d6f(endpoint);
    const mergedOptions = {
        ...$1c107765b37ed233$export$275d5db7d2747e8e,
        ...options,
        headers: {
            ...$1c107765b37ed233$export$275d5db7d2747e8e.headers,
            ...options.headers
        }
    };
    console.log(`API Call: ${options.method || 'GET'} ${url}`);
    return fetch(url, mergedOptions);
};


const $9af4cadc91c8ef9b$var$ClientArea = ()=>{
    const [cpf, setCpf] = (0, $kmRPR$react.useState)('') // CPF formatado para exibição
    ;
    const [cpfLimpo, setCpfLimpo] = (0, $kmRPR$react.useState)('') // CPF sem formatação para API
    ;
    const [isLoading, setIsLoading] = (0, $kmRPR$react.useState)(false);
    const [processData, setProcessData] = (0, $kmRPR$react.useState)(null);
    const [error, setError] = (0, $kmRPR$react.useState)('');
    const [selectedEtapa, setSelectedEtapa] = (0, $kmRPR$react.useState)(null);
    const [showEtapaModal, setShowEtapaModal] = (0, $kmRPR$react.useState)(false);
    const [isUpdating, setIsUpdating] = (0, $kmRPR$react.useState)(false);
    const [autoRefreshEnabled, setAutoRefreshEnabled] = (0, $kmRPR$react.useState)(true);
    const [lastSyncTime, setLastSyncTime] = (0, $kmRPR$react.useState)(null);
    const [debugMode, setDebugMode] = (0, $kmRPR$react.useState)(false);
    const intervalRef = (0, $kmRPR$react.useRef)(null);
    const formatCPF = (value)=>{
        const numbers = value.replace(/\D/g, '');
        if (numbers.length <= 11) return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
        return value;
    };
    const handleCPFChange = (e)=>{
        const numbers = e.target.value.replace(/\D/g, '');
        const formatted = formatCPF(e.target.value);
        setCpf(formatted);
        setCpfLimpo(numbers);
    };
    // Auto-refresh para sincronização automática
    (0, $kmRPR$react.useEffect)(()=>{
        if (processData && autoRefreshEnabled && cpfLimpo) {
            console.log("\uD83D\uDD04 Iniciando auto-refresh a cada 30 segundos");
            intervalRef.current = setInterval(()=>{
                console.log("\u23F0 Auto-refresh executando...");
                syncProcessData();
            }, 30000) // 30 segundos
            ;
        }
        return ()=>{
            if (intervalRef.current) {
                console.log("\uD83D\uDED1 Parando auto-refresh");
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
    }, [
        processData,
        autoRefreshEnabled,
        cpfLimpo
    ]);
    // Limpar intervalo quando componente for desmontado
    (0, $kmRPR$react.useEffect)(()=>{
        return ()=>{
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);
    // Função para atualizar dados do servidor
    const atualizarDadosDoServidor = async (cpfCliente)=>{
        try {
            console.log('Atualizando dados do cliente no servidor:', cpfCliente);
            // Chamar endpoint de atualização
            const updateResponse = await (0, $1c107765b37ed233$export$7f9256869ac7089d)('/api/atualizar-cliente', {
                method: 'POST',
                body: JSON.stringify({
                    cpf: cpfCliente
                })
            });
            if (updateResponse.ok) {
                const result = await updateResponse.json();
                console.log('Dados atualizados com sucesso:', result);
            } else console.warn('Erro ao atualizar dados no servidor');
        } catch (error) {
            console.warn("Erro de conex\xe3o com servidor:", error);
        }
    };
    const syncProcessData = async ()=>{
        if (!cpfLimpo) return;
        setIsUpdating(true);
        try {
            console.log("\uD83D\uDD04 Sincronizando dados do servidor para CPF:", cpfLimpo);
            // Adicionar timestamp para evitar cache do navegador
            const timestamp = new Date().getTime();
            const response = await (0, $1c107765b37ed233$export$7f9256869ac7089d)(`/api/processos/${cpfLimpo}?t=${timestamp}`);
            console.log("\uD83D\uDCE1 Resposta da API:", {
                status: response.status,
                statusText: response.statusText,
                url: response.url
            });
            if (response.ok) {
                const data = await response.json();
                console.log("\uD83D\uDCCA Dados recebidos do servidor:", data);
                if (data && data.length > 0) {
                    // Log dos dados atuais antes da atualização
                    console.log("\uD83D\uDCCB Dados atuais no estado:", {
                        cliente: processData?.nome,
                        processos: processData?.processos?.length || 0,
                        faseAtual: processData?.processos?.[0]?.faseProcessual,
                        progresso: processData?.processos?.[0]?.jornada?.progresso
                    });
                    // Atualizar dados com informações do servidor
                    const clienteAtualizado = {
                        id: data[0].cliente_id || processData?.id || '1',
                        cpf: cpfLimpo,
                        nome: data[0].cliente_nome || 'Cliente',
                        telefone: data[0].cliente_telefone || '',
                        email: data[0].cliente_email || '',
                        endereco: data[0].cliente_endereco || '',
                        status: 'ativo',
                        observacoes: processData?.observacoes || '',
                        dataCadastro: processData?.dataCadastro || new Date().toISOString(),
                        acessos: processData?.acessos || []
                    };
                    const processosAtualizados = data.map((p)=>({
                            id: p.id,
                            clienteId: clienteAtualizado.id,
                            numeroProcesso: p.numero_processo,
                            tipoAcao: p.tipo_acao || 'Trabalhista',
                            tribunal: p.tribunal || 'TRT',
                            vara: p.vara || 'Vara do Trabalho',
                            dataDistribuicao: p.data_distribuicao || new Date().toLocaleDateString('pt-BR'),
                            valorCausa: p.valor_causa || 'R$ 0,00',
                            status: p.status || 'Ativo',
                            faseProcessual: p.fase_processual || 'Protocolo',
                            parteContraria: p.parte_contraria || '',
                            advogadoContrario: p.advogado_contrario || '',
                            observacoes: p.observacoes || '',
                            proximaAudiencia: p.proxima_audiencia || ''
                        }));
                    // Gerar jornada baseada na fase processual atual
                    const processoPrincipal = processosAtualizados[0];
                    const faseAtual = processoPrincipal?.faseProcessual || 'Protocolo';
                    const etapasJornada = [
                        {
                            id: 1,
                            nome: 'Protocolo',
                            nomeExibicao: 'Protocolo',
                            descricao: 'Processo iniciado e protocolado.',
                            icone: "\uD83D\uDCDD",
                            concluida: faseAtual !== 'Protocolo',
                            ativa: faseAtual === 'Protocolo'
                        },
                        {
                            id: 2,
                            nome: 'Citacao',
                            nomeExibicao: 'Citacao',
                            descricao: 'Notificacao das partes.',
                            icone: "\uD83D\uDCEC",
                            concluida: ![
                                'Protocolo'
                            ].includes(faseAtual),
                            ativa: faseAtual === 'Citacao'
                        },
                        {
                            id: 3,
                            nome: 'Conciliacao',
                            nomeExibicao: 'Conciliacao',
                            descricao: 'Tentativa de acordo.',
                            icone: "\uD83E\uDD1D",
                            concluida: ![
                                'Protocolo',
                                'Citacao'
                            ].includes(faseAtual),
                            ativa: faseAtual === 'Conciliacao'
                        },
                        {
                            id: 4,
                            nome: 'Instrucao',
                            nomeExibicao: 'Instrucao',
                            descricao: 'Coleta de evidencias.',
                            icone: "\uD83D\uDCCB",
                            concluida: ![
                                'Protocolo',
                                'Citacao',
                                'Conciliacao'
                            ].includes(faseAtual),
                            ativa: faseAtual === 'Instrucao'
                        },
                        {
                            id: 5,
                            nome: 'Sentenca',
                            nomeExibicao: 'Sentenca',
                            descricao: 'Julgamento do processo.',
                            icone: "\uD83D\uDD28",
                            concluida: ![
                                'Protocolo',
                                'Citacao',
                                'Conciliacao',
                                'Instrucao'
                            ].includes(faseAtual),
                            ativa: faseAtual === 'Sentenca'
                        },
                        {
                            id: 6,
                            nome: 'Finalizado',
                            nomeExibicao: 'Finalizado',
                            descricao: 'Processo finalizado.',
                            icone: "\u2705",
                            concluida: faseAtual === 'Finalizado',
                            ativa: faseAtual === 'Finalizado'
                        }
                    ];
                    // Calcular progresso baseado na fase atual
                    const faseIndex = etapasJornada.findIndex((e)=>e.nome === faseAtual);
                    const progresso = faseIndex >= 0 ? (faseIndex + 1) / etapasJornada.length * 100 : 0;
                    const jornadaAtualizada = {
                        etapaAtual: faseIndex + 1,
                        etapas: etapasJornada,
                        progresso: progresso
                    };
                    // Atualizar processo com jornada
                    const processoComJornada = {
                        ...processoPrincipal,
                        jornada: jornadaAtualizada
                    };
                    setProcessData({
                        ...clienteAtualizado,
                        processos: [
                            processoComJornada
                        ]
                    });
                    // Log dos dados após a atualização
                    console.log("\uD83D\uDCCB Dados ap\xf3s atualiza\xe7\xe3o:", {
                        cliente: clienteAtualizado.nome,
                        processos: 1,
                        faseAtual: faseAtual,
                        progresso: progresso.toFixed(1) + '%',
                        dadosServidor: {
                            status: data[0].status,
                            fase_processual: data[0].fase_processual,
                            observacoes: data[0].observacoes,
                            proxima_audiencia: data[0].proxima_audiencia
                        }
                    });
                    // Atualizar timestamp da última sincronização
                    setLastSyncTime(new Date().toLocaleTimeString('pt-BR'));
                    console.log("\u2705 Dados sincronizados com sucesso do servidor");
                    console.log("\uD83D\uDCC8 Progresso atualizado:", progresso.toFixed(1) + '%');
                    console.log("\uD83C\uDFAF Fase atual:", faseAtual);
                } else {
                    console.log("\u26A0\uFE0F Nenhum processo encontrado para este CPF");
                    setError('Nenhum processo encontrado para este CPF');
                }
            } else {
                console.error("\u274C Erro ao buscar dados do servidor");
                setError('Erro ao sincronizar dados. Tente novamente.');
            }
        } catch (error) {
            console.error("\u274C Erro ao sincronizar dados do servidor:", error);
            setError("Erro de conex\xe3o. Verifique sua internet e tente novamente.");
        } finally{
            setIsUpdating(false);
        }
    };
    // Função de debug para testar consulta direta ao banco
    const debugDirectQuery = async ()=>{
        if (!cpfLimpo) return;
        try {
            console.log("\uD83D\uDD0D DEBUG - Consultando dados diretos do banco...");
            const timestamp = new Date().getTime();
            const response = await (0, $1c107765b37ed233$export$7f9256869ac7089d)(`/api/debug/${cpfLimpo}?t=${timestamp}`);
            if (response.ok) {
                const debugData = await response.json();
                console.log("\uD83D\uDD0D DEBUG - Dados diretos do banco:", debugData);
                // Comparar com dados atuais em cache
                console.log("\uD83D\uDD0D DEBUG - Compara\xe7\xe3o:");
                console.log("  \uD83D\uDCCA Dados em cache:", {
                    cliente: processData?.nome,
                    processos: processData?.processos?.length || 0,
                    faseAtual: processData?.processos?.[0]?.faseProcessual,
                    progresso: processData?.processos?.[0]?.jornada?.progresso
                });
                console.log("  \uD83D\uDCCA Dados do banco:", {
                    totalProcessos: debugData.totalProcessos,
                    primeiroProcesso: debugData.dados[0] || null
                });
                alert(`Debug conclu\xeddo! Verifique o console para detalhes.

Resumo:
- Dados em cache: ${processData?.processos?.length || 0} processo(s)\n- Dados no banco: ${debugData.totalProcessos} processo(s)\n- Timestamp: ${debugData.debug.consultaRealizada}`);
            } else {
                console.error("\uD83D\uDD0D DEBUG - Erro na consulta:", response.statusText);
                alert('Erro na consulta de debug. Verifique o console.');
            }
        } catch (error) {
            console.error("\uD83D\uDD0D DEBUG - Erro:", error);
            alert('Erro na consulta de debug. Verifique o console.');
        }
    };
    // Função para abrir modal de detalhes da etapa
    const handleEtapaClick = (etapa)=>{
        setSelectedEtapa(etapa);
        setShowEtapaModal(true);
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setIsLoading(true);
        setError('');
        setProcessData(null);
        try {
            // Primeiro, tentar atualizar dados do servidor
            await atualizarDadosDoServidor(cpfLimpo);
            // Definir etapas simplificadas da jornada (apenas fases essenciais para o cliente)
            const etapasJornada = [
                {
                    id: 1,
                    nome: 'Protocolo',
                    nomeExibicao: 'Protocolo',
                    descricao: 'Processo iniciado e protocolado.',
                    icone: "\uD83D\uDCDD",
                    concluida: true,
                    ativa: false
                },
                {
                    id: 2,
                    nome: 'Citacao',
                    nomeExibicao: 'Citacao',
                    descricao: 'Notificacao das partes.',
                    icone: "\uD83D\uDCEC",
                    concluida: true,
                    ativa: false
                },
                {
                    id: 3,
                    nome: 'Conciliacao',
                    nomeExibicao: 'Conciliacao',
                    descricao: 'Tentativa de acordo.',
                    icone: "\uD83E\uDD1D",
                    concluida: true,
                    ativa: false
                },
                {
                    id: 4,
                    nome: 'Instrucao',
                    nomeExibicao: 'Instrucao',
                    descricao: 'Coleta de evidencias.',
                    icone: "\uD83D\uDCCB",
                    concluida: true,
                    ativa: false
                },
                {
                    id: 5,
                    nome: 'Sentenca',
                    nomeExibicao: 'Sentenca',
                    descricao: 'Julgamento do processo.',
                    icone: "\uD83D\uDD28",
                    concluida: false,
                    ativa: true
                },
                {
                    id: 6,
                    nome: 'Finalizado',
                    nomeExibicao: 'Finalizado',
                    descricao: 'Processo finalizado.',
                    icone: "\u2705",
                    concluida: false,
                    ativa: false
                }
            ];
            // Tentar buscar dados do servidor primeiro
            let cliente = null;
            let processos = [];
            try {
                // Buscar processos do cliente via API
                console.log('Buscando dados via API para CPF:', cpfLimpo);
                const response = await (0, $1c107765b37ed233$export$7f9256869ac7089d)(`/api/processos/${cpfLimpo}`);
                if (response.ok) {
                    const data = await response.json();
                    // Verificar se a API retornou sucesso
                    if (data.success === false) console.log("Cliente n\xe3o encontrado na API:", data.message);
                    else {
                        // A API retorna um objeto com propriedade 'data' que contém o array
                        const processosList = data.data || data;
                        if (processosList && processosList.length > 0) {
                            // Dados encontrados no servidor
                            cliente = {
                                id: processosList[0].cliente_id || '1',
                                cpf: cpfLimpo,
                                nome: processosList[0].cliente_nome || 'Cliente',
                                telefone: processosList[0].cliente_telefone || '',
                                email: processosList[0].cliente_email || '',
                                endereco: processosList[0].cliente_endereco || '',
                                status: 'ativo',
                                observacoes: '',
                                dataCadastro: new Date().toISOString().split('T')[0],
                                acessos: []
                            };
                            processos = processosList.map((p)=>({
                                    id: p.id,
                                    clienteId: cliente?.id || '',
                                    numeroProcesso: p.numero,
                                    tipoAcao: p.tipo || 'Trabalhista',
                                    tribunal: p.tribunal || 'TRT',
                                    vara: p.vara || 'Vara do Trabalho',
                                    dataDistribuicao: p.data_distribuicao || p.data_inicio || new Date().toLocaleDateString('pt-BR'),
                                    valorCausa: p.valor || 'R$ 0,00',
                                    status: p.status || 'Ativo',
                                    faseProcessual: p.fase_processual || 'Protocolo',
                                    parteContraria: p.autor || '',
                                    advogadoContrario: p.reu || '',
                                    observacoes: p.observacoes || '',
                                    proximaAudiencia: p.proxima_audiencia || ''
                                }));
                            console.log('Dados carregados do servidor:', {
                                cliente: cliente.nome,
                                processos: processos.length
                            });
                        }
                    }
                }
            } catch (apiError) {
                console.warn('Erro ao buscar dados da API:', apiError);
            }
            // Se não encontrou dados no servidor, exibir erro
            if (!cliente) {
                setError("CPF n\xe3o encontrado em nossa base de dados. Verifique se o CPF est\xe1 correto ou entre em contato conosco.");
                setIsLoading(false);
                return;
            }
            // Registrar acesso do cliente
            const novoAcesso = {
                id: Date.now().toString(),
                data: new Date().toLocaleString('pt-BR'),
                ip: 'Simulado',
                dispositivo: navigator.userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'
            };
            cliente.acessos = cliente.acessos || [];
            cliente.acessos.push(novoAcesso);
            // Registrar acesso no servidor
            try {
                await (0, $1c107765b37ed233$export$7f9256869ac7089d)('/api/analytics/usuario/' + cpfLimpo, {
                    method: 'POST',
                    body: JSON.stringify({
                        ip: 'Simulado',
                        pagina: 'area-cliente'
                    })
                });
            } catch (error) {
                console.warn('Erro ao registrar acesso no servidor:', error);
            }
            // Os processos já foram carregados anteriormente
            const processosCliente = processos;
            // Garantir que cada processo tenha uma jornada válida baseada na fase real
            const processosComJornada = processosCliente.map((processo)=>{
                console.log('Processando jornada para processo:', processo.numeroProcesso, 'Fase:', processo.faseProcessual);
                // Sempre recriar a jornada baseada na fase processual atual
                let etapaAtual = 1;
                let progresso = 17;
                const faseAtual = processo.faseProcessual?.toLowerCase() || 'protocolo';
                console.log('Fase atual do processo:', faseAtual);
                // Mapear fase para etapa correta (incluindo variações)
                switch(faseAtual){
                    case 'protocolo':
                    case 'distribuicao':
                    case 'distribuido':
                    case 'distribuida':
                        etapaAtual = 1;
                        progresso = 17;
                        break;
                    case 'citacao':
                    case 'citado':
                    case 'citada':
                        etapaAtual = 2;
                        progresso = 33;
                        break;
                    case 'conciliacao':
                    case 'audiencia':
                    case 'tentativa de conciliacao':
                        etapaAtual = 3;
                        progresso = 50;
                        break;
                    case 'instrucao':
                    case 'producao de provas':
                    case 'fase instrutoria':
                        etapaAtual = 4;
                        progresso = 67;
                        break;
                    case 'sentenca':
                    case 'julgamento':
                    case 'concluso para sentenca':
                        etapaAtual = 5;
                        progresso = 83;
                        break;
                    case 'recurso':
                    case 'finalizado':
                    case 'arquivado':
                    case 'baixado':
                    case 'transitado em julgado':
                        etapaAtual = 6;
                        progresso = 100;
                        break;
                    default:
                        console.log("Fase n\xe3o reconhecida, usando protocolo como padr\xe3o:", faseAtual);
                        etapaAtual = 1;
                        progresso = 17;
                }
                console.log('Etapa calculada:', etapaAtual, 'Progresso:', progresso);
                // Definir etapas simplificadas da jornada
                const etapasValidas = [
                    {
                        id: 1,
                        nome: 'Protocolo',
                        nomeExibicao: 'Protocolo',
                        descricao: 'Processo iniciado e protocolado.',
                        icone: "\uD83D\uDCDD",
                        concluida: false,
                        ativa: false
                    },
                    {
                        id: 2,
                        nome: "Cita\xe7\xe3o",
                        nomeExibicao: "Cita\xe7\xe3o",
                        descricao: "Notifica\xe7\xe3o das partes.",
                        icone: "\uD83D\uDCEC",
                        concluida: false,
                        ativa: false
                    },
                    {
                        id: 3,
                        nome: "Concilia\xe7\xe3o",
                        nomeExibicao: "Concilia\xe7\xe3o",
                        descricao: 'Tentativa de acordo.',
                        icone: "\uD83E\uDD1D",
                        concluida: false,
                        ativa: false
                    },
                    {
                        id: 4,
                        nome: "Instru\xe7\xe3o",
                        nomeExibicao: "Instru\xe7\xe3o",
                        descricao: "Coleta de evid\xeancias.",
                        icone: "\uD83D\uDCCB",
                        concluida: false,
                        ativa: false
                    },
                    {
                        id: 5,
                        nome: "Senten\xe7a",
                        nomeExibicao: "Senten\xe7a",
                        descricao: 'Julgamento do processo.',
                        icone: "\uD83D\uDD28",
                        concluida: false,
                        ativa: false
                    },
                    {
                        id: 6,
                        nome: 'Finalizado',
                        nomeExibicao: 'Finalizado',
                        descricao: 'Processo finalizado.',
                        icone: "\u2705",
                        concluida: false,
                        ativa: false
                    }
                ];
                // Criar jornada atualizada baseada na etapa atual
                const jornadaAtualizada = etapasValidas.map((etapa, index)=>({
                        ...etapa,
                        concluida: index < etapaAtual - 1,
                        ativa: index === etapaAtual - 1
                    }));
                processo.jornada = {
                    etapaAtual: etapaAtual,
                    etapas: jornadaAtualizada,
                    progresso: progresso
                };
                console.log('Jornada criada para processo:', processo.numeroProcesso, processo.jornada);
                return processo;
            });
            // Adicionar os processos ao objeto cliente
            cliente.processos = processosComJornada;
            setProcessData(cliente);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erro ao consultar processos');
        } finally{
            setIsLoading(false);
        }
    };
    const getStatusColor = (status)=>{
        switch(status){
            case 'Ativo':
                return 'bg-green-100 text-green-800';
            case 'Suspenso':
                return 'bg-yellow-100 text-yellow-800';
            case 'Finalizado':
                return 'bg-blue-100 text-blue-800';
            case 'Arquivado':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };
    const getFaseColor = (fase)=>{
        switch(fase){
            case 'Protocolo':
                return 'bg-purple-100 text-purple-800';
            case 'Conciliacao':
                return 'bg-blue-100 text-blue-800';
            case 'Instrucao':
                return 'bg-orange-100 text-orange-800';
            case 'Sentenca':
                return 'bg-red-100 text-red-800';
            case 'Recurso':
                return 'bg-yellow-100 text-yellow-800';
            case 'Finalizado':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };
    const generateWhatsAppMessage = (clienteData)=>{
        const totalAcessos = clienteData.acessos ? clienteData.acessos.length : 0;
        const ultimoAcesso = clienteData.acessos && clienteData.acessos.length > 0 ? clienteData.acessos[clienteData.acessos.length - 1].data : 'Primeiro acesso';
        let message = `*INFORMA\xc7\xd5ES DO CLIENTE*

`;
        message += `\u{1F464} *Nome:* ${clienteData.nome}\n`;
        message += `\u{1F4C4} *CPF:* ${clienteData.cpf}\n`;
        message += `\u{1F4DE} *Telefone:* ${clienteData.telefone}\n`;
        message += `\u{1F4E7} *Email:* ${clienteData.email}\n`;
        message += `\u{1F3E0} *Endere\xe7o:* ${clienteData.endereco}\n\n`;
        message += `*ESTAT\xcdSTICAS DE ACESSO*

`;
        message += `\u{1F522} *Total de acessos:* ${totalAcessos}\n`;
        message += `\u{23F0} *\xdaltimo acesso:* ${ultimoAcesso}\n\n`;
        if (clienteData.processos && clienteData.processos.length > 0) {
            message += `*PROCESSOS (${clienteData.processos.length})*\n\n`;
            clienteData.processos.forEach((processo, index)=>{
                message += `\u{1F4CB} *Processo ${index + 1}:*\n`;
                message += `\u{2022} N\xfamero: ${processo.numeroProcesso}\n`;
                message += `\u{2022} Tipo: ${processo.tipoAcao}\n`;
                message += `\u{2022} Status: ${processo.status}\n`;
                message += `\u{2022} Fase: ${processo.faseProcessual}\n`;
                message += `\u{2022} Valor: ${processo.valorCausa}\n`;
                if (processo.proximaAudiencia) message += `\u{2022} Pr\xf3xima Audi\xeancia: ${processo.proximaAudiencia}\n`;
                message += `\n`;
            });
        }
        message += `Preciso de ajuda com meus processos trabalhistas.`;
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/5511991163529?text=${encodedMessage}`;
    };
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
        className: "min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50",
        children: [
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "md:hidden bg-white shadow-lg sticky top-0 z-50",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "px-4 py-3",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center space-x-3",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: "w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                            className: "text-white text-lg",
                                            children: "\u2696\uFE0F"
                                        })
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h1", {
                                                className: "text-lg font-bold text-gray-800",
                                                children: "\xc1rea do Cliente"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                className: "text-xs text-gray-600",
                                                children: "Processos Trabalhistas"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                to: "/",
                                className: "px-3 py-2 bg-gray-100 rounded-lg text-gray-600 text-sm font-medium",
                                children: "\uD83C\uDFE0 In\xedcio"
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "hidden md:block text-center mb-8",
                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "flex flex-col items-center space-y-4",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                        className: "text-white text-2xl",
                                        children: "\u2696\uFE0F"
                                    })
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h1", {
                                            className: "text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                                            children: "\xc1rea do Cliente"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-lg md:text-xl text-gray-600 max-w-2xl mx-auto",
                                            children: "Consulte o status dos seus processos trabalhistas em tempo real"
                                        })
                                    ]
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "bg-white rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl p-4 md:p-8 lg:p-12",
                        children: !processData || !processData.processos ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("form", {
                            onSubmit: handleSubmit,
                            className: "space-y-6 md:space-y-8",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "max-w-md mx-auto",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                            htmlFor: "cpf",
                                            className: "block text-lg md:text-xl font-semibold text-gray-700 mb-4 text-center",
                                            children: "Digite seu CPF para consultar:"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "relative",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                    type: "text",
                                                    id: "cpf",
                                                    value: cpf,
                                                    onChange: handleCPFChange,
                                                    placeholder: "000.000.000-00",
                                                    maxLength: 14,
                                                    className: "w-full px-4 py-4 md:px-6 md:py-5 border-2 border-gray-300 rounded-xl md:rounded-2xl focus:ring-4 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-center text-lg md:text-xl font-medium shadow-lg hover:shadow-xl bg-gradient-to-r from-white to-gray-50",
                                                    required: true
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                    className: "absolute inset-y-0 left-0 pl-4 md:pl-6 flex items-center pointer-events-none",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-gray-400 text-lg md:text-xl",
                                                        children: "\uD83D\uDCC4"
                                                    })
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                error && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "mb-6 p-4 md:p-6 bg-red-50 border-2 border-red-200 rounded-xl md:rounded-2xl max-w-md mx-auto",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                        className: "text-red-600 text-center text-sm md:text-base font-medium",
                                        children: error
                                    })
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "max-w-md mx-auto",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        type: "submit",
                                        disabled: isLoading,
                                        className: "w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg md:text-xl py-4 md:py-5 rounded-xl md:rounded-2xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105",
                                        children: isLoading ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex items-center justify-center",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                    className: "animate-spin rounded-full h-6 w-6 md:h-8 md:w-8 border-b-2 border-white mr-3 md:mr-4"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-base md:text-lg",
                                                    children: "Consultando..."
                                                })
                                            ]
                                        }) : /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                            className: "flex items-center justify-center",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "mr-2 md:mr-3 text-lg md:text-xl",
                                                    children: "\uD83D\uDD0D"
                                                }),
                                                "Consultar Processos"
                                            ]
                                        })
                                    })
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "md:hidden mt-6 max-w-md mx-auto",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)((0, $kmRPR$reactrouterdom.Link), {
                                        to: "/",
                                        className: "w-full inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold text-base hover:from-green-600 hover:to-emerald-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                className: "mr-2 text-lg",
                                                children: "\uD83C\uDFE0"
                                            }),
                                            "Voltar ao In\xedcio"
                                        ]
                                    })
                                })
                            ]
                        }) : /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "space-y-6 md:space-y-8",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "md:hidden bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border-2 border-blue-200 shadow-lg",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center space-x-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-white text-lg font-bold",
                                                    children: processData.nome.charAt(0)
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("h2", {
                                                        className: "text-lg font-bold text-gray-800 mb-1",
                                                        children: [
                                                            "Ol\xe1, ",
                                                            processData.nome,
                                                            "!"
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                        className: "text-sm text-gray-600",
                                                        children: [
                                                            "CPF: ",
                                                            processData.cpf
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                        className: "text-sm text-blue-600 font-medium",
                                                        children: [
                                                            processData.processos?.length || 0,
                                                            " processo(s)"
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "hidden md:block bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200 shadow-xl",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center space-x-6",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-white text-2xl font-bold",
                                                    children: processData.nome.charAt(0)
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("h2", {
                                                        className: "text-2xl font-bold text-gray-800 mb-2",
                                                        children: [
                                                            "Bem-vindo, ",
                                                            processData.nome,
                                                            "!"
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                        className: "text-lg text-gray-600",
                                                        children: [
                                                            "CPF: ",
                                                            processData.cpf
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                        className: "text-base text-blue-600 font-medium",
                                                        children: [
                                                            processData.processos?.length || 0,
                                                            " processo(s) encontrado(s)"
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "text-center",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("h3", {
                                        className: "text-xl md:text-2xl font-bold text-gray-800 flex items-center justify-center",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                className: "mr-2 md:mr-3 text-xl md:text-2xl",
                                                children: "\uD83D\uDCCB"
                                            }),
                                            "Seus Processos (",
                                            processData.processos?.length || 0,
                                            ")"
                                        ]
                                    })
                                }),
                                processData.processos?.length === 0 ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "text-center py-8 md:py-12",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                            className: "text-6xl md:text-8xl mb-4 md:mb-6",
                                            children: "\uD83D\uDCCB"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                            className: "text-lg md:text-xl font-semibold text-gray-700 mb-2 md:mb-3",
                                            children: "Nenhum processo encontrado"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-sm md:text-base text-gray-500",
                                            children: "Entre em contato conosco para mais informa\xe7\xf5es."
                                        })
                                    ]
                                }) : /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "space-y-4 md:space-y-6",
                                    children: processData.processos?.map((processo, index)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "bg-white border-2 border-gray-200 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "md:hidden space-y-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "flex items-center justify-between",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "flex items-center space-x-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                            className: "w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center",
                                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                                className: "text-white text-sm font-bold",
                                                                                children: [
                                                                                    "#",
                                                                                    index + 1
                                                                                ]
                                                                            })
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("h4", {
                                                                                    className: "text-sm font-bold text-gray-800",
                                                                                    children: [
                                                                                        "Processo ",
                                                                                        index + 1
                                                                                    ]
                                                                                }),
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                    className: "text-xs text-gray-600",
                                                                                    children: processo.numeroProcesso
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "text-right",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                        className: `px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(processo.status)}`,
                                                                        children: processo.status
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "grid grid-cols-2 gap-2 text-xs",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-gray-500",
                                                                            children: "Tipo:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "font-medium",
                                                                            children: processo.tipoAcao
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-gray-500",
                                                                            children: "Valor:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "font-medium",
                                                                            children: processo.valorCausa
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-gray-500",
                                                                            children: "Fase:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: `font-medium ${getFaseColor(processo.faseProcessual)}`,
                                                                            children: processo.faseProcessual
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-gray-500",
                                                                            children: "Tribunal:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "font-medium",
                                                                            children: processo.tribunal
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        processo.proximaAudiencia && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "bg-yellow-50 border border-yellow-200 rounded-lg p-3",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                className: "flex items-center space-x-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                        className: "text-yellow-600 text-sm",
                                                                        children: "\uD83D\uDCC5"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                className: "text-xs font-medium text-yellow-800",
                                                                                children: "Pr\xf3xima Audi\xeancia"
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                className: "text-xs text-yellow-700",
                                                                                children: processo.proximaAudiencia
                                                                            })
                                                                        ]
                                                                    })
                                                                ]
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "hidden md:block",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "flex items-center justify-between mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "flex items-center space-x-4",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                            className: "w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg",
                                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                                className: "text-white text-lg font-bold",
                                                                                children: [
                                                                                    "#",
                                                                                    index + 1
                                                                                ]
                                                                            })
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("h4", {
                                                                                    className: "text-lg font-bold text-gray-800",
                                                                                    children: [
                                                                                        "Processo ",
                                                                                        index + 1
                                                                                    ]
                                                                                }),
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                    className: "text-sm text-gray-600",
                                                                                    children: processo.numeroProcesso
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "text-right",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                        className: `px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(processo.status)}`,
                                                                        children: processo.status
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-sm text-gray-500",
                                                                            children: "Tipo de A\xe7\xe3o:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "font-medium",
                                                                            children: processo.tipoAcao
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-sm text-gray-500",
                                                                            children: "Valor da Causa:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "font-medium",
                                                                            children: processo.valorCausa
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-sm text-gray-500",
                                                                            children: "Fase Processual:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: `font-medium ${getFaseColor(processo.faseProcessual)}`,
                                                                            children: processo.faseProcessual
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-sm text-gray-500",
                                                                            children: "Tribunal:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "font-medium",
                                                                            children: processo.tribunal
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        processo.proximaAudiencia && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                className: "flex items-center space-x-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                        className: "text-yellow-600 text-lg",
                                                                        children: "\uD83D\uDCC5"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                className: "font-medium text-yellow-800",
                                                                                children: "Pr\xf3xima Audi\xeancia"
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                className: "text-sm text-yellow-700",
                                                                                children: processo.proximaAudiencia
                                                                            })
                                                                        ]
                                                                    })
                                                                ]
                                                            })
                                                        })
                                                    ]
                                                }),
                                                processo.jornada && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "mt-4 md:mt-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "flex items-center justify-between mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("h5", {
                                                                    className: "text-base md:text-lg font-bold text-gray-800 flex items-center",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "mr-2 text-base md:text-lg",
                                                                            children: "\u2696\uFE0F"
                                                                        }),
                                                                        "Jornada do Processo"
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "flex items-center gap-2 md:gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                                            onClick: ()=>setDebugMode(!debugMode),
                                                                            className: `text-xs px-2 py-1 rounded-md transition-all duration-300 flex items-center gap-1 font-medium ${debugMode ? 'bg-orange-100 text-orange-700 border border-orange-300' : 'bg-gray-100 text-gray-600 border border-gray-300'}`,
                                                                            title: debugMode ? "Modo debug ativo" : "Ativar modo debug",
                                                                            children: [
                                                                                "\uD83D\uDD0D",
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "hidden md:inline text-xs",
                                                                                    children: debugMode ? 'Debug' : 'Debug'
                                                                                })
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                                            onClick: ()=>setAutoRefreshEnabled(!autoRefreshEnabled),
                                                                            className: `text-xs px-2 py-1 rounded-md transition-all duration-300 flex items-center gap-1 font-medium ${autoRefreshEnabled ? 'bg-green-100 text-green-700 border border-green-300' : 'bg-gray-100 text-gray-600 border border-gray-300'}`,
                                                                            title: autoRefreshEnabled ? "Auto-refresh ativo (30s)" : "Auto-refresh desativado",
                                                                            children: [
                                                                                autoRefreshEnabled ? "\uD83D\uDD04" : "\u23F8\uFE0F",
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "hidden md:inline text-xs",
                                                                                    children: autoRefreshEnabled ? 'Auto' : 'Manual'
                                                                                })
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                            onClick: syncProcessData,
                                                                            disabled: isUpdating,
                                                                            className: `text-xs md:text-sm px-3 md:px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-1 md:gap-2 font-medium shadow-md ${isUpdating ? 'bg-gray-400 text-white cursor-not-allowed' : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg transform hover:scale-105'}`,
                                                                            title: isUpdating ? "Sincronizando dados..." : "Sincronizar dados atualizados",
                                                                            children: isUpdating ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)((0, $kmRPR$reactjsxruntime.Fragment), {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                        className: "animate-spin w-3 h-3 md:w-4 md:h-4 border-2 border-white border-t-transparent rounded-full"
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                        className: "hidden md:inline",
                                                                                        children: "Sincronizando..."
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                        className: "md:hidden",
                                                                                        children: "..."
                                                                                    })
                                                                                ]
                                                                            }) : /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)((0, $kmRPR$reactjsxruntime.Fragment), {
                                                                                children: [
                                                                                    "\uD83D\uDD04",
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                        className: "hidden md:inline",
                                                                                        children: "Atualizar"
                                                                                    })
                                                                                ]
                                                                            })
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                            className: "text-xs md:text-sm text-neutral-600 font-medium",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "hidden md:inline",
                                                                                    children: "Progresso: "
                                                                                }),
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                                    className: "text-blue-600 font-bold",
                                                                                    children: [
                                                                                        processo.jornada.progresso.toFixed(1),
                                                                                        "%"
                                                                                    ]
                                                                                }),
                                                                                lastSyncTime && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                    className: "text-xs text-gray-500 mt-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "hidden md:inline",
                                                                                            children: "\xdaltima sync: "
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "md:hidden",
                                                                                            children: "Sync: "
                                                                                        }),
                                                                                        lastSyncTime
                                                                                    ]
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "w-full bg-gray-200 rounded-full h-2 mb-4 md:mb-6",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                className: "bg-gradient-to-r from-primary-500 to-rose-500 h-2 rounded-full transition-all duration-500",
                                                                style: {
                                                                    width: `${processo.jornada.progresso}%`
                                                                }
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "md:hidden",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                className: "space-y-3",
                                                                children: processo.jornada.etapas.map((etapa)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                        className: `relative p-3 rounded-lg border-2 transition-all duration-300 ${etapa.concluida ? 'bg-green-50 border-green-200' : etapa.ativa ? 'bg-blue-50 border-blue-300 shadow-md ring-2 ring-blue-200' : 'bg-gray-50 border-gray-200'}`,
                                                                        onClick: ()=>handleEtapaClick(etapa),
                                                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                            className: "flex items-center justify-between",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                    className: "flex items-center space-x-3",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-lg",
                                                                                            children: etapa.icone
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                            children: [
                                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h6", {
                                                                                                    className: "font-medium text-sm text-gray-800",
                                                                                                    children: etapa.nomeExibicao
                                                                                                }),
                                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                                    className: "text-xs text-gray-600",
                                                                                                    children: etapa.descricao
                                                                                                })
                                                                                            ]
                                                                                        })
                                                                                    ]
                                                                                }),
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                    className: "flex items-center",
                                                                                    children: [
                                                                                        etapa.concluida && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-green-500 text-sm",
                                                                                            children: "\u2705"
                                                                                        }),
                                                                                        etapa.ativa && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-blue-500 text-sm",
                                                                                            children: "\uD83D\uDD04"
                                                                                        })
                                                                                    ]
                                                                                })
                                                                            ]
                                                                        })
                                                                    }, etapa.id))
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "hidden md:block",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
                                                                children: processo.jornada.etapas.map((etapa)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        className: `relative p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer ${etapa.concluida ? 'bg-green-50 border-green-200 shadow-sm' : etapa.ativa ? 'bg-blue-50 border-blue-300 shadow-md ring-2 ring-blue-200' : 'bg-gray-50 border-gray-200'}`,
                                                                        onClick: ()=>handleEtapaClick(etapa),
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "flex items-center justify-between mb-2",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                        className: "text-2xl",
                                                                                        children: etapa.icone
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                        className: "flex items-center",
                                                                                        children: [
                                                                                            etapa.concluida && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                                className: "text-green-500 text-sm",
                                                                                                children: "\u2705"
                                                                                            }),
                                                                                            etapa.ativa && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                                className: "text-blue-500 text-sm",
                                                                                                children: "\uD83D\uDD04"
                                                                                            })
                                                                                        ]
                                                                                    })
                                                                                ]
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h6", {
                                                                                className: "font-medium text-sm text-gray-800 mb-1",
                                                                                children: etapa.nomeExibicao
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                className: "text-xs text-gray-600",
                                                                                children: etapa.descricao
                                                                            })
                                                                        ]
                                                                    }, etapa.id))
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "md:hidden mt-4 flex space-x-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("a", {
                                                            href: generateWhatsAppMessage(processData),
                                                            target: "_blank",
                                                            rel: "noopener noreferrer",
                                                            className: "flex-1 bg-green-500 text-white text-sm py-3 px-4 rounded-lg font-medium hover:bg-green-600 transition-all duration-300 text-center",
                                                            children: "\uD83D\uDCF1 WhatsApp"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                            onClick: ()=>window.print(),
                                                            className: "flex-1 bg-blue-500 text-white text-sm py-3 px-4 rounded-lg font-medium hover:bg-blue-600 transition-all duration-300",
                                                            children: "\uD83D\uDDA8\uFE0F Imprimir"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "hidden md:flex mt-6 space-x-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("a", {
                                                            href: generateWhatsAppMessage(processData),
                                                            target: "_blank",
                                                            rel: "noopener noreferrer",
                                                            className: "bg-green-500 text-white text-sm py-3 px-6 rounded-lg font-medium hover:bg-green-600 transition-all duration-300 flex items-center space-x-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                    children: "\uD83D\uDCF1"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                    children: "Enviar WhatsApp"
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                            onClick: ()=>window.print(),
                                                            className: "bg-blue-500 text-white text-sm py-3 px-6 rounded-lg font-medium hover:bg-blue-600 transition-all duration-300 flex items-center space-x-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                    children: "\uD83D\uDDA8\uFE0F"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                    children: "Imprimir"
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        }, index))
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "hidden md:block text-center mt-8",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)((0, $kmRPR$reactrouterdom.Link), {
                                        to: "/",
                                        className: "inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl font-bold text-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                className: "mr-3 text-xl",
                                                children: "\uD83C\uDFE0"
                                            }),
                                            "Voltar ao In\xedcio"
                                        ]
                                    })
                                })
                            ]
                        })
                    })
                ]
            }),
            showEtapaModal && selectedEtapa && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "bg-white rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "flex items-center justify-between mb-4",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("h3", {
                                    className: "text-lg font-bold text-gray-800 flex items-center",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                            className: "mr-2 text-xl",
                                            children: selectedEtapa.icone
                                        }),
                                        selectedEtapa.nomeExibicao
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                    onClick: ()=>setShowEtapaModal(false),
                                    className: "text-gray-400 hover:text-gray-600 text-xl",
                                    children: "\u2715"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                            className: "text-gray-600 mb-4",
                            children: selectedEtapa.descricao
                        }),
                        selectedEtapa.observacoes && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                            className: "bg-blue-50 border border-blue-200 rounded-lg p-3",
                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                className: "text-sm text-blue-800",
                                children: selectedEtapa.observacoes
                            })
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                            className: "mt-6 flex justify-end",
                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                onClick: ()=>setShowEtapaModal(false),
                                className: "bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-all duration-300",
                                children: "Fechar"
                            })
                        })
                    ]
                })
            })
        ]
    });
};
var $9af4cadc91c8ef9b$export$2e2bcd8739ae039 = $9af4cadc91c8ef9b$var$ClientArea;








// Serviço para integração com redes sociais
class $dc4124d02d962d0d$var$SocialMediaService {
    // Configurar Instagram
    configureInstagram(config) {
        this.instagramConfig = config;
    }
    // Configurar LinkedIn
    configureLinkedIn(config) {
        this.linkedinConfig = config;
    }
    // Publicar no Instagram
    async publishToInstagram(post) {
        if (!this.instagramConfig) return {
            success: false,
            error: "Instagram n\xe3o configurado"
        };
        try {
            // Para Instagram, precisamos primeiro fazer upload da imagem (se houver)
            // e depois criar o post
            // Simulação da API do Instagram
            // Na implementação real, você usaria a Instagram Basic Display API
            // ou Instagram Graph API
            const response = await this.simulateInstagramPost(post);
            return {
                success: true,
                postId: response.id,
                url: `https://instagram.com/p/${response.id}`
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Erro desconhecido'
            };
        }
    }
    // Publicar no LinkedIn
    async publishToLinkedIn(post) {
        if (!this.linkedinConfig) return {
            success: false,
            error: "LinkedIn n\xe3o configurado"
        };
        try {
            // Simulação da API do LinkedIn
            // Na implementação real, você usaria a LinkedIn API v2
            const response = await this.simulateLinkedInPost(post);
            return {
                success: true,
                postId: response.id,
                url: `https://linkedin.com/posts/${response.id}`
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Erro desconhecido'
            };
        }
    }
    // Simulação da publicação no Instagram
    async simulateInstagramPost(post) {
        // Simular delay da API
        await new Promise((resolve)=>setTimeout(resolve, 1000));
        // Simular resposta da API
        return {
            id: `ig_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        };
    }
    // Simulação da publicação no LinkedIn
    async simulateLinkedInPost(post) {
        // Simular delay da API
        await new Promise((resolve)=>setTimeout(resolve, 1000));
        // Simular resposta da API
        return {
            id: `li_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        };
    }
    // Obter estatísticas do Instagram (simulado)
    async getInstagramStats() {
        if (!this.instagramConfig) throw new Error("Instagram n\xe3o configurado");
        // Simular dados de estatísticas
        return {
            followers: 1250,
            following: 180,
            posts: 45,
            engagement_rate: 4.2
        };
    }
    // Obter estatísticas do LinkedIn (simulado)
    async getLinkedInStats() {
        if (!this.linkedinConfig) throw new Error("LinkedIn n\xe3o configurado");
        // Simular dados de estatísticas
        return {
            connections: 850,
            followers: 320,
            posts: 28,
            profile_views: 156
        };
    }
    // Agendar publicação (funcionalidade futura)
    async schedulePost(post, platform, scheduledTime) {
        // Esta funcionalidade seria implementada com um sistema de agendamento
        // como node-cron ou integração com serviços como Buffer/Hootsuite
        return {
            success: true,
            postId: `scheduled_${Date.now()}`,
            url: "Agendado para publica\xe7\xe3o"
        };
    }
    // Validar configurações
    isInstagramConfigured() {
        return this.instagramConfig !== null && !!this.instagramConfig.accessToken && !!this.instagramConfig.userId;
    }
    isLinkedInConfigured() {
        return this.linkedinConfig !== null && !!this.linkedinConfig.accessToken && !!this.linkedinConfig.personId;
    }
    constructor(){
        this.instagramConfig = null;
        this.linkedinConfig = null;
    }
}
const $dc4124d02d962d0d$export$4c0ac720db749b03 = new $dc4124d02d962d0d$var$SocialMediaService();
const $dc4124d02d962d0d$export$5de7c85c6d508ba3 = {
    instagram: (accessToken, userId)=>{
        $dc4124d02d962d0d$export$4c0ac720db749b03.configureInstagram({
            accessToken: accessToken,
            userId: userId
        });
    },
    linkedin: (accessToken, personId)=>{
        $dc4124d02d962d0d$export$4c0ac720db749b03.configureLinkedIn({
            accessToken: accessToken,
            personId: personId
        });
    }
}; // Guia de implementação real:
 /*
PARA IMPLEMENTAÇÃO REAL COM APIS:

1. INSTAGRAM:
   - Use Instagram Basic Display API ou Instagram Graph API
   - Necessário: App Facebook/Instagram, tokens de acesso
   - Endpoint: https://graph.instagram.com/me/media
   - Documentação: https://developers.facebook.com/docs/instagram-api

2. LINKEDIN:
   - Use LinkedIn API v2
   - Necessário: LinkedIn App, OAuth 2.0
   - Endpoint: https://api.linkedin.com/v2/ugcPosts
   - Documentação: https://docs.microsoft.com/en-us/linkedin/

3. CONFIGURAÇÃO DE AMBIENTE:
   - Adicione as chaves de API no arquivo .env
   - Configure CORS adequadamente
   - Implemente refresh tokens para renovação automática

4. SEGURANÇA:
   - Nunca exponha tokens no frontend
   - Use proxy backend para chamadas de API
   - Implemente rate limiting
*/ 


const $b73645f131a4697e$var$SocialMediaConfig = ()=>{
    const [config, setConfig] = (0, $kmRPR$react.useState)({
        instagram: {
            accessToken: '',
            userId: '',
            configured: false
        },
        linkedin: {
            accessToken: '',
            personId: '',
            configured: false
        }
    });
    const [showTokens, setShowTokens] = (0, $kmRPR$react.useState)({
        instagram: false,
        linkedin: false
    });
    const [stats, setStats] = (0, $kmRPR$react.useState)({
        instagram: null,
        linkedin: null
    });
    const [loading, setLoading] = (0, $kmRPR$react.useState)({
        instagram: false,
        linkedin: false,
        stats: false
    });
    const [messages, setMessages] = (0, $kmRPR$react.useState)({
        instagram: '',
        linkedin: ''
    });
    // Carregar configurações salvas
    (0, $kmRPR$react.useEffect)(()=>{
        const savedConfig = localStorage.getItem('socialMediaConfig');
        if (savedConfig) {
            const parsed = JSON.parse(savedConfig);
            setConfig(parsed);
            // Configurar serviços se já estiverem salvos
            if (parsed.instagram.configured) (0, $dc4124d02d962d0d$export$5de7c85c6d508ba3).instagram(parsed.instagram.accessToken, parsed.instagram.userId);
            if (parsed.linkedin.configured) (0, $dc4124d02d962d0d$export$5de7c85c6d508ba3).linkedin(parsed.linkedin.accessToken, parsed.linkedin.personId);
        }
    }, []);
    // Salvar configuração do Instagram
    const saveInstagramConfig = async ()=>{
        if (!config.instagram.accessToken || !config.instagram.userId) {
            setMessages({
                ...messages,
                instagram: "Preencha todos os campos obrigat\xf3rios"
            });
            return;
        }
        setLoading({
            ...loading,
            instagram: true
        });
        try {
            // Configurar o serviço
            (0, $dc4124d02d962d0d$export$5de7c85c6d508ba3).instagram(config.instagram.accessToken, config.instagram.userId);
            // Testar a configuração
            await (0, $dc4124d02d962d0d$export$4c0ac720db749b03).getInstagramStats();
            const newConfig = {
                ...config,
                instagram: {
                    ...config.instagram,
                    configured: true
                }
            };
            setConfig(newConfig);
            localStorage.setItem('socialMediaConfig', JSON.stringify(newConfig));
            setMessages({
                ...messages,
                instagram: 'Instagram configurado com sucesso!'
            });
            // Limpar mensagem após 3 segundos
            setTimeout(()=>{
                setMessages({
                    ...messages,
                    instagram: ''
                });
            }, 3000);
        } catch (error) {
            setMessages({
                ...messages,
                instagram: 'Erro ao configurar Instagram. Verifique as credenciais.'
            });
        } finally{
            setLoading({
                ...loading,
                instagram: false
            });
        }
    };
    // Salvar configuração do LinkedIn
    const saveLinkedInConfig = async ()=>{
        if (!config.linkedin.accessToken || !config.linkedin.personId) {
            setMessages({
                ...messages,
                linkedin: "Preencha todos os campos obrigat\xf3rios"
            });
            return;
        }
        setLoading({
            ...loading,
            linkedin: true
        });
        try {
            // Configurar o serviço
            (0, $dc4124d02d962d0d$export$5de7c85c6d508ba3).linkedin(config.linkedin.accessToken, config.linkedin.personId);
            // Testar a configuração
            await (0, $dc4124d02d962d0d$export$4c0ac720db749b03).getLinkedInStats();
            const newConfig = {
                ...config,
                linkedin: {
                    ...config.linkedin,
                    configured: true
                }
            };
            setConfig(newConfig);
            localStorage.setItem('socialMediaConfig', JSON.stringify(newConfig));
            setMessages({
                ...messages,
                linkedin: 'LinkedIn configurado com sucesso!'
            });
            // Limpar mensagem após 3 segundos
            setTimeout(()=>{
                setMessages({
                    ...messages,
                    linkedin: ''
                });
            }, 3000);
        } catch (error) {
            setMessages({
                ...messages,
                linkedin: 'Erro ao configurar LinkedIn. Verifique as credenciais.'
            });
        } finally{
            setLoading({
                ...loading,
                linkedin: false
            });
        }
    };
    // Carregar estatísticas
    const loadStats = async ()=>{
        setLoading({
            ...loading,
            stats: true
        });
        try {
            const [instagramStats, linkedinStats] = await Promise.allSettled([
                config.instagram.configured ? (0, $dc4124d02d962d0d$export$4c0ac720db749b03).getInstagramStats() : Promise.resolve(null),
                config.linkedin.configured ? (0, $dc4124d02d962d0d$export$4c0ac720db749b03).getLinkedInStats() : Promise.resolve(null)
            ]);
            setStats({
                instagram: instagramStats.status === 'fulfilled' ? instagramStats.value : null,
                linkedin: linkedinStats.status === 'fulfilled' ? linkedinStats.value : null
            });
        } catch (error) {
            console.error("Erro ao carregar estat\xedsticas:", error);
        } finally{
            setLoading({
                ...loading,
                stats: false
            });
        }
    };
    // Desconectar plataforma
    const disconnectPlatform = (platform)=>{
        const newConfig = {
            ...config,
            [platform]: {
                accessToken: '',
                userId: platform === 'instagram' ? '' : config.linkedin.personId,
                personId: platform === 'linkedin' ? '' : config.instagram.userId,
                configured: false
            }
        };
        setConfig(newConfig);
        localStorage.setItem('socialMediaConfig', JSON.stringify(newConfig));
        setMessages({
            ...messages,
            [platform]: `${platform} desconectado`
        });
    };
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
        className: "bg-white rounded-lg shadow-sm p-6",
        children: [
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "flex items-center gap-3 mb-6",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaCog), {
                        className: "text-2xl text-gray-600"
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                        className: "text-2xl font-bold text-gray-900",
                        children: "Configura\xe7\xf5es de Redes Sociais"
                    })
                ]
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "border border-gray-200 rounded-lg p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center gap-3 mb-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaInstagram), {
                                        className: "text-2xl text-pink-500"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                        className: "text-xl font-semibold text-gray-900",
                                        children: "Instagram"
                                    }),
                                    config.instagram.configured && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                        className: "bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaCheck), {
                                                className: "text-xs"
                                            }),
                                            " Conectado"
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-gray-700 mb-2",
                                                children: "Access Token *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                        type: showTokens.instagram ? 'text' : 'password',
                                                        value: config.instagram.accessToken,
                                                        onChange: (e)=>setConfig({
                                                                ...config,
                                                                instagram: {
                                                                    ...config.instagram,
                                                                    accessToken: e.target.value
                                                                }
                                                            }),
                                                        className: "w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500",
                                                        placeholder: "Seu Instagram Access Token"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                        type: "button",
                                                        onClick: ()=>setShowTokens({
                                                                ...showTokens,
                                                                instagram: !showTokens.instagram
                                                            }),
                                                        className: "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600",
                                                        children: showTokens.instagram ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEyeSlash), {}) : /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEye), {})
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-gray-700 mb-2",
                                                children: "User ID *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: config.instagram.userId,
                                                onChange: (e)=>setConfig({
                                                        ...config,
                                                        instagram: {
                                                            ...config.instagram,
                                                            userId: e.target.value
                                                        }
                                                    }),
                                                className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500",
                                                placeholder: "Seu Instagram User ID"
                                            })
                                        ]
                                    }),
                                    messages.instagram && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: `p-3 rounded-md text-sm ${messages.instagram.includes('sucesso') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`,
                                        children: messages.instagram
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                onClick: saveInstagramConfig,
                                                disabled: loading.instagram,
                                                className: "flex-1 bg-pink-500 hover:bg-pink-600 disabled:bg-pink-300 text-white px-4 py-2 rounded-md font-medium flex items-center justify-center gap-2 transition-colors",
                                                children: [
                                                    loading.instagram ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"
                                                    }) : /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaSave), {}),
                                                    config.instagram.configured ? 'Atualizar' : 'Conectar'
                                                ]
                                            }),
                                            config.instagram.configured && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                onClick: ()=>disconnectPlatform('instagram'),
                                                className: "px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTimes), {}),
                                                    " Desconectar"
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "border border-gray-200 rounded-lg p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center gap-3 mb-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaLinkedin), {
                                        className: "text-2xl text-blue-600"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                        className: "text-xl font-semibold text-gray-900",
                                        children: "LinkedIn"
                                    }),
                                    config.linkedin.configured && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                        className: "bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaCheck), {
                                                className: "text-xs"
                                            }),
                                            " Conectado"
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-gray-700 mb-2",
                                                children: "Access Token *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                        type: showTokens.linkedin ? 'text' : 'password',
                                                        value: config.linkedin.accessToken,
                                                        onChange: (e)=>setConfig({
                                                                ...config,
                                                                linkedin: {
                                                                    ...config.linkedin,
                                                                    accessToken: e.target.value
                                                                }
                                                            }),
                                                        className: "w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
                                                        placeholder: "Seu LinkedIn Access Token"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                        type: "button",
                                                        onClick: ()=>setShowTokens({
                                                                ...showTokens,
                                                                linkedin: !showTokens.linkedin
                                                            }),
                                                        className: "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600",
                                                        children: showTokens.linkedin ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEyeSlash), {}) : /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEye), {})
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-gray-700 mb-2",
                                                children: "Person ID *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: config.linkedin.personId,
                                                onChange: (e)=>setConfig({
                                                        ...config,
                                                        linkedin: {
                                                            ...config.linkedin,
                                                            personId: e.target.value
                                                        }
                                                    }),
                                                className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
                                                placeholder: "Seu LinkedIn Person ID"
                                            })
                                        ]
                                    }),
                                    messages.linkedin && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: `p-3 rounded-md text-sm ${messages.linkedin.includes('sucesso') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`,
                                        children: messages.linkedin
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                onClick: saveLinkedInConfig,
                                                disabled: loading.linkedin,
                                                className: "flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-4 py-2 rounded-md font-medium flex items-center justify-center gap-2 transition-colors",
                                                children: [
                                                    loading.linkedin ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"
                                                    }) : /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaSave), {}),
                                                    config.linkedin.configured ? 'Atualizar' : 'Conectar'
                                                ]
                                            }),
                                            config.linkedin.configured && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                onClick: ()=>disconnectPlatform('linkedin'),
                                                className: "px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTimes), {}),
                                                    " Desconectar"
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            (config.instagram.configured || config.linkedin.configured) && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "mt-8",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "flex items-center justify-between mb-4",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                className: "text-lg font-semibold text-gray-900",
                                children: "Estat\xedsticas das Redes Sociais"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                onClick: loadStats,
                                disabled: loading.stats,
                                className: "bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors",
                                children: loading.stats ? /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"
                                }) : 'Atualizar'
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                        children: [
                            config.instagram.configured && stats.instagram && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-lg p-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center gap-2 mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaInstagram), {
                                                className: "text-pink-500"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                className: "font-semibold text-gray-900",
                                                children: "Instagram"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-gray-600",
                                                        children: "Seguidores:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "font-semibold text-gray-900",
                                                        children: stats.instagram.followers?.toLocaleString()
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-gray-600",
                                                        children: "Posts:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "font-semibold text-gray-900",
                                                        children: stats.instagram.posts
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-gray-600",
                                                        children: "Seguindo:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "font-semibold text-gray-900",
                                                        children: stats.instagram.following
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-gray-600",
                                                        children: "Engajamento:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                        className: "font-semibold text-gray-900",
                                                        children: [
                                                            stats.instagram.engagement_rate,
                                                            "%"
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }),
                            config.linkedin.configured && stats.linkedin && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center gap-2 mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaLinkedin), {
                                                className: "text-blue-600"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                className: "font-semibold text-gray-900",
                                                children: "LinkedIn"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-gray-600",
                                                        children: "Conex\xf5es:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "font-semibold text-gray-900",
                                                        children: stats.linkedin.connections?.toLocaleString()
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-gray-600",
                                                        children: "Seguidores:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "font-semibold text-gray-900",
                                                        children: stats.linkedin.followers
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-gray-600",
                                                        children: "Posts:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "font-semibold text-gray-900",
                                                        children: stats.linkedin.posts
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-gray-600",
                                                        children: "Visualiza\xe7\xf5es:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "font-semibold text-gray-900",
                                                        children: stats.linkedin.profile_views
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                        className: "font-semibold text-blue-900 mb-2",
                        children: "Como obter as credenciais:"
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "text-sm text-blue-800 space-y-2",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("strong", {
                                        children: "Instagram:"
                                    }),
                                    " Acesse o Facebook Developers, crie um app, configure Instagram Basic Display API e obtenha o Access Token e User ID."
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("strong", {
                                        children: "LinkedIn:"
                                    }),
                                    " Acesse LinkedIn Developers, crie um app, configure as permiss\xf5es necess\xe1rias e obtenha o Access Token e Person ID."
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "mt-3 text-xs text-blue-600",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("strong", {
                                        children: "Nota:"
                                    }),
                                    " Esta \xe9 uma vers\xe3o de demonstra\xe7\xe3o. Para uso em produ\xe7\xe3o, implemente OAuth 2.0 adequado e armazene tokens de forma segura."
                                ]
                            })
                        ]
                    })
                ]
            })
        ]
    });
};
var $b73645f131a4697e$export$2e2bcd8739ae039 = $b73645f131a4697e$var$SocialMediaConfig;





const $a07b62123d3974fc$var$ContentManagement = ()=>{
    const [activeSection, setActiveSection] = (0, $kmRPR$react.useState)('posts');
    const [posts, setPosts] = (0, $kmRPR$react.useState)([
        {
            id: '1',
            title: "Direitos do Consumidor: O que voc\xea precisa saber",
            content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
            excerpt: "Conhe\xe7a seus direitos como consumidor e saiba como se proteger.",
            category: 'juridico',
            tags: [
                'direito do consumidor',
                "prote\xe7\xe3o"
            ],
            status: 'published',
            publishDate: '2024-01-15',
            author: 'Gabriela Schiavi',
            views: 245,
            featured: true
        },
        {
            id: '2',
            title: "Mudan\xe7as na Lei Trabalhista 2024",
            content: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
            excerpt: "Principais altera\xe7\xf5es na legisla\xe7\xe3o trabalhista para este ano.",
            category: 'noticias',
            tags: [
                'direito trabalhista',
                "legisla\xe7\xe3o"
            ],
            status: 'draft',
            publishDate: '2024-01-20',
            author: 'Gabriela Schiavi',
            views: 0,
            featured: false
        }
    ]);
    const [advertisements, setAdvertisements] = (0, $kmRPR$react.useState)([
        {
            id: '1',
            title: 'Banner Principal',
            imageUrl: '/api/placeholder/300/200',
            linkUrl: 'https://example.com',
            position: 'header',
            active: true,
            startDate: '2024-01-01',
            endDate: '2024-12-31'
        }
    ]);
    const [editingPost, setEditingPost] = (0, $kmRPR$react.useState)(null);
    const [editingAd, setEditingAd] = (0, $kmRPR$react.useState)(null);
    const [showPostModal, setShowPostModal] = (0, $kmRPR$react.useState)(false);
    const [showAdModal, setShowAdModal] = (0, $kmRPR$react.useState)(false);
    const handleCreatePost = ()=>{
        const newPost = {
            id: Date.now().toString(),
            title: '',
            content: '',
            excerpt: '',
            category: 'juridico',
            tags: [],
            status: 'draft',
            publishDate: new Date().toISOString().split('T')[0],
            author: 'Gabriela Schiavi',
            views: 0,
            featured: false
        };
        setEditingPost(newPost);
        setShowPostModal(true);
    };
    const handleSavePost = ()=>{
        if (!editingPost) return;
        if (editingPost.id && posts.find((p)=>p.id === editingPost.id)) setPosts(posts.map((p)=>p.id === editingPost.id ? editingPost : p));
        else setPosts([
            ...posts,
            {
                ...editingPost,
                id: Date.now().toString()
            }
        ]);
        setEditingPost(null);
        setShowPostModal(false);
    };
    const handleDeletePost = (id)=>{
        setPosts(posts.filter((p)=>p.id !== id));
    };
    const handleCreateAd = ()=>{
        const newAd = {
            id: Date.now().toString(),
            title: '',
            imageUrl: '',
            linkUrl: '',
            position: 'sidebar',
            active: true,
            startDate: new Date().toISOString().split('T')[0],
            endDate: new Date(Date.now() + 2592000000).toISOString().split('T')[0]
        };
        setEditingAd(newAd);
        setShowAdModal(true);
    };
    const handleSaveAd = ()=>{
        if (!editingAd) return;
        if (editingAd.id && advertisements.find((a)=>a.id === editingAd.id)) setAdvertisements(advertisements.map((a)=>a.id === editingAd.id ? editingAd : a));
        else setAdvertisements([
            ...advertisements,
            {
                ...editingAd,
                id: Date.now().toString()
            }
        ]);
        setEditingAd(null);
        setShowAdModal(false);
    };
    const handleDeleteAd = (id)=>{
        setAdvertisements(advertisements.filter((a)=>a.id !== id));
    };
    const getCategoryColor = (category)=>{
        const colors = {
            juridico: 'bg-blue-100 text-blue-800',
            noticias: 'bg-green-100 text-green-800',
            dicas: 'bg-yellow-100 text-yellow-800',
            artigos: 'bg-purple-100 text-purple-800'
        };
        return colors[category] || 'bg-gray-100 text-gray-800';
    };
    const getPositionColor = (position)=>{
        const colors = {
            sidebar: 'bg-blue-100 text-blue-800',
            header: 'bg-green-100 text-green-800',
            footer: 'bg-yellow-100 text-yellow-800',
            'between-posts': 'bg-purple-100 text-purple-800'
        };
        return colors[position] || 'bg-gray-100 text-gray-800';
    };
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                        className: "text-2xl font-bold text-neutral-800",
                        children: "Gerenciamento de Conte\xfados"
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "flex space-x-2",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                onClick: ()=>setActiveSection('posts'),
                                className: `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${activeSection === 'posts' ? 'bg-primary-500 text-white' : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'}`,
                                children: "Posts"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                onClick: ()=>setActiveSection('ads'),
                                className: `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${activeSection === 'ads' ? 'bg-primary-500 text-white' : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'}`,
                                children: "An\xfancios"
                            })
                        ]
                    })
                ]
            }),
            activeSection === 'posts' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "space-y-6",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "flex justify-between items-center",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                className: "text-lg font-semibold text-neutral-800",
                                children: "Posts do Blog"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                onClick: handleCreatePost,
                                className: "flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-all duration-200",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaPlus), {
                                        className: "text-sm"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                        children: "Novo Post"
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "grid gap-4",
                        children: posts.map((post)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                className: "bg-white rounded-xl shadow-lg p-6 border border-neutral-200",
                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "flex justify-between items-start mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center space-x-2 mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                            className: "text-lg font-semibold text-neutral-800",
                                                            children: post.title
                                                        }),
                                                        post.featured && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: "bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full",
                                                            children: "Destaque"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                    className: "text-neutral-600 text-sm mb-3",
                                                    children: post.excerpt
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center space-x-4 text-sm text-neutral-500",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: `px-2 py-1 rounded-full text-xs ${getCategoryColor(post.category)}`,
                                                            children: post.category
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: `px-2 py-1 rounded-full text-xs ${post.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`,
                                                            children: post.status === 'published' ? 'Publicado' : 'Rascunho'
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                            className: "flex items-center space-x-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEye), {
                                                                    className: "text-xs"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                    children: post.views
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                            className: "flex items-center space-x-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaCalendar), {
                                                                    className: "text-xs"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                    children: new Date(post.publishDate).toLocaleDateString('pt-BR')
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                post.tags.length > 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center space-x-1 mt-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTags), {
                                                            className: "text-xs text-neutral-400"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "flex flex-wrap gap-1",
                                                            children: post.tags.map((tag, index)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                    className: "bg-neutral-100 text-neutral-600 text-xs px-2 py-1 rounded",
                                                                    children: tag
                                                                }, index))
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex space-x-2 ml-4",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                    onClick: ()=>{
                                                        setEditingPost(post);
                                                        setShowPostModal(true);
                                                    },
                                                    className: "p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-200",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEdit), {})
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                    onClick: ()=>handleDeletePost(post.id),
                                                    className: "p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all duration-200",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTrash), {})
                                                })
                                            ]
                                        })
                                    ]
                                })
                            }, post.id))
                    })
                ]
            }),
            activeSection === 'ads' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "space-y-6",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "flex justify-between items-center",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                className: "text-lg font-semibold text-neutral-800",
                                children: "An\xfancios"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                onClick: handleCreateAd,
                                className: "flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-all duration-200",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaPlus), {
                                        className: "text-sm"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                        children: "Novo An\xfancio"
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "grid gap-4",
                        children: advertisements.map((ad)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                className: "bg-white rounded-xl shadow-lg p-6 border border-neutral-200",
                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "flex justify-between items-start",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                    className: "text-lg font-semibold text-neutral-800 mb-2",
                                                    children: ad.title
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center space-x-4 text-sm text-neutral-500 mb-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: `px-2 py-1 rounded-full text-xs ${getPositionColor(ad.position)}`,
                                                            children: ad.position
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: `px-2 py-1 rounded-full text-xs ${ad.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`,
                                                            children: ad.active ? 'Ativo' : 'Inativo'
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "text-sm text-neutral-600",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                            children: [
                                                                "Per\xedodo: ",
                                                                new Date(ad.startDate).toLocaleDateString('pt-BR'),
                                                                " - ",
                                                                new Date(ad.endDate).toLocaleDateString('pt-BR')
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                            children: [
                                                                "Link: ",
                                                                ad.linkUrl
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex space-x-2 ml-4",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                    onClick: ()=>{
                                                        setEditingAd(ad);
                                                        setShowAdModal(true);
                                                    },
                                                    className: "p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-200",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEdit), {})
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                    onClick: ()=>handleDeleteAd(ad.id),
                                                    className: "p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all duration-200",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTrash), {})
                                                })
                                            ]
                                        })
                                    ]
                                })
                            }, ad.id))
                    })
                ]
            }),
            showPostModal && editingPost && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-between items-center mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                        className: "text-xl font-bold text-neutral-800",
                                        children: editingPost.id && posts.find((p)=>p.id === editingPost.id) ? 'Editar Post' : 'Novo Post'
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowPostModal(false);
                                            setEditingPost(null);
                                        },
                                        className: "p-2 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-lg",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTimes), {})
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "T\xedtulo"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingPost.title,
                                                onChange: (e)=>setEditingPost({
                                                        ...editingPost,
                                                        title: e.target.value
                                                    }),
                                                className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Resumo"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingPost.excerpt,
                                                onChange: (e)=>setEditingPost({
                                                        ...editingPost,
                                                        excerpt: e.target.value
                                                    }),
                                                className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Conte\xfado"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("textarea", {
                                                value: editingPost.content,
                                                onChange: (e)=>setEditingPost({
                                                        ...editingPost,
                                                        content: e.target.value
                                                    }),
                                                rows: 8,
                                                className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-2",
                                                        children: "Categoria"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                        value: editingPost.category,
                                                        onChange: (e)=>setEditingPost({
                                                                ...editingPost,
                                                                category: e.target.value
                                                            }),
                                                        className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                value: "juridico",
                                                                children: "Jur\xeddico"
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                value: "noticias",
                                                                children: "Not\xedcias"
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                value: "dicas",
                                                                children: "Dicas"
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                value: "artigos",
                                                                children: "Artigos"
                                                            })
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-2",
                                                        children: "Status"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                        value: editingPost.status,
                                                        onChange: (e)=>setEditingPost({
                                                                ...editingPost,
                                                                status: e.target.value
                                                            }),
                                                        className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                value: "draft",
                                                                children: "Rascunho"
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                                value: "published",
                                                                children: "Publicado"
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Tags (separadas por v\xedrgula)"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingPost.tags.join(', '),
                                                onChange: (e)=>setEditingPost({
                                                        ...editingPost,
                                                        tags: e.target.value.split(',').map((tag)=>tag.trim()).filter((tag)=>tag)
                                                    }),
                                                className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "checkbox",
                                                id: "featured",
                                                checked: editingPost.featured,
                                                onChange: (e)=>setEditingPost({
                                                        ...editingPost,
                                                        featured: e.target.checked
                                                    }),
                                                className: "mr-2"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                htmlFor: "featured",
                                                className: "text-sm font-medium text-neutral-700",
                                                children: "Post em destaque"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-end space-x-3 mt-6 pt-6 border-t border-neutral-200",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowPostModal(false);
                                            setEditingPost(null);
                                        },
                                        className: "px-4 py-2 text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100 rounded-lg transition-all duration-200",
                                        children: "Cancelar"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                        onClick: handleSavePost,
                                        className: "flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-all duration-200",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaSave), {
                                                className: "text-sm"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                children: "Salvar"
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            showAdModal && editingAd && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-between items-center mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                        className: "text-xl font-bold text-neutral-800",
                                        children: editingAd.id && advertisements.find((a)=>a.id === editingAd.id) ? "Editar An\xfancio" : "Novo An\xfancio"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowAdModal(false);
                                            setEditingAd(null);
                                        },
                                        className: "p-2 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-lg",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTimes), {})
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "T\xedtulo"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingAd.title,
                                                onChange: (e)=>setEditingAd({
                                                        ...editingAd,
                                                        title: e.target.value
                                                    }),
                                                className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "URL da Imagem"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingAd.imageUrl,
                                                onChange: (e)=>setEditingAd({
                                                        ...editingAd,
                                                        imageUrl: e.target.value
                                                    }),
                                                className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Link de Destino"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingAd.linkUrl,
                                                onChange: (e)=>setEditingAd({
                                                        ...editingAd,
                                                        linkUrl: e.target.value
                                                    }),
                                                className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Posi\xe7\xe3o"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingAd.position,
                                                onChange: (e)=>setEditingAd({
                                                        ...editingAd,
                                                        position: e.target.value
                                                    }),
                                                className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "sidebar",
                                                        children: "Barra Lateral"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "header",
                                                        children: "Cabe\xe7alho"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "footer",
                                                        children: "Rodap\xe9"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "between-posts",
                                                        children: "Entre Posts"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-2",
                                                        children: "Data In\xedcio"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                        type: "date",
                                                        value: editingAd.startDate,
                                                        onChange: (e)=>setEditingAd({
                                                                ...editingAd,
                                                                startDate: e.target.value
                                                            }),
                                                        className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-2",
                                                        children: "Data Fim"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                        type: "date",
                                                        value: editingAd.endDate,
                                                        onChange: (e)=>setEditingAd({
                                                                ...editingAd,
                                                                endDate: e.target.value
                                                            }),
                                                        className: "w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "checkbox",
                                                id: "active",
                                                checked: editingAd.active,
                                                onChange: (e)=>setEditingAd({
                                                        ...editingAd,
                                                        active: e.target.checked
                                                    }),
                                                className: "mr-2"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                htmlFor: "active",
                                                className: "text-sm font-medium text-neutral-700",
                                                children: "An\xfancio ativo"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-end space-x-3 mt-6 pt-6 border-t border-neutral-200",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowAdModal(false);
                                            setEditingAd(null);
                                        },
                                        className: "px-4 py-2 text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100 rounded-lg transition-all duration-200",
                                        children: "Cancelar"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                        onClick: handleSaveAd,
                                        className: "flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-all duration-200",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaSave), {
                                                className: "text-sm"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                children: "Salvar"
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                })
            })
        ]
    });
};
var $a07b62123d3974fc$export$2e2bcd8739ae039 = $a07b62123d3974fc$var$ContentManagement;



const $81cb854e5ed7e7a3$var$AdminArea = ()=>{
    // Estados de autenticação
    const [isLoggedIn, setIsLoggedIn] = (0, $kmRPR$react.useState)(false);
    const [username, setUsername] = (0, $kmRPR$react.useState)('');
    const [password, setPassword] = (0, $kmRPR$react.useState)('');
    // Estados de navegação
    const [activeTab, setActiveTab] = (0, $kmRPR$react.useState)('dashboard');
    const [sidebarOpen, setSidebarOpen] = (0, $kmRPR$react.useState)(true);
    // Estados de dados
    const [clientes, setClientes] = (0, $kmRPR$react.useState)([]);
    const [processos, setProcessos] = (0, $kmRPR$react.useState)([]);
    const [honorarios, setHonorarios] = (0, $kmRPR$react.useState)([]);
    const [stats, setStats] = (0, $kmRPR$react.useState)({
        totalClientes: 0,
        totalProcessos: 0,
        processosAtivos: 0,
        processosSuspensos: 0,
        processosFinalizados: 0,
        clientesSemProcesso: 0,
        faturamentoMensal: 0,
        inadimplencia: 0
    });
    // Estados de formulários
    const [showClienteForm, setShowClienteForm] = (0, $kmRPR$react.useState)(false);
    const [showProcessoForm, setShowProcessoForm] = (0, $kmRPR$react.useState)(false);
    const [showAtualizacaoForm, setShowAtualizacaoForm] = (0, $kmRPR$react.useState)(false);
    const [showAudienciaForm, setShowAudienciaForm] = (0, $kmRPR$react.useState)(false);
    const [showHonorarioForm, setShowHonorarioForm] = (0, $kmRPR$react.useState)(false);
    const [editingCliente, setEditingCliente] = (0, $kmRPR$react.useState)({});
    const [editingProcesso, setEditingProcesso] = (0, $kmRPR$react.useState)({});
    const [editingAtualizacao, setEditingAtualizacao] = (0, $kmRPR$react.useState)({});
    const [editingAudiencia, setEditingAudiencia] = (0, $kmRPR$react.useState)({});
    const [editingHonorario, setEditingHonorario] = (0, $kmRPR$react.useState)({});
    const [selectedFiles, setSelectedFiles] = (0, $kmRPR$react.useState)([]);
    const [searchTerm, setSearchTerm] = (0, $kmRPR$react.useState)('');
    const [selectedProcessoId, setSelectedProcessoId] = (0, $kmRPR$react.useState)('');
    const [showPixQR, setShowPixQR] = (0, $kmRPR$react.useState)(false);
    const [selectedCliente, setSelectedCliente] = (0, $kmRPR$react.useState)(null);
    const [selectedProcesso, setSelectedProcesso] = (0, $kmRPR$react.useState)(null);
    const [showClienteDetails, setShowClienteDetails] = (0, $kmRPR$react.useState)(false);
    const [showProcessoDetails, setShowProcessoDetails] = (0, $kmRPR$react.useState)(false);
    // Estados para atualização em lote
    const [showBatchUpdateForm, setShowBatchUpdateForm] = (0, $kmRPR$react.useState)(false);
    const [batchUpdateData, setBatchUpdateData] = (0, $kmRPR$react.useState)({
        input: '',
        tipo: 'observacao',
        descricao: '',
        novaFase: '',
        numeroProcessos: ''
    });
    // Estados para novas funcionalidades
    const [emailCampaigns, setEmailCampaigns] = (0, $kmRPR$react.useState)([
        {
            id: '1',
            nome: 'Campanha de Boas-vindas',
            assunto: "Bem-vindo ao nosso escrit\xf3rio!",
            conteudo: "Ol\xe1! Seja bem-vindo ao nosso escrit\xf3rio...",
            status: 'enviada',
            destinatarios: [
                'cliente@exemplo.com'
            ],
            dataCriacao: new Date().toISOString(),
            dataEnvio: new Date().toISOString()
        },
        {
            id: '2',
            nome: 'Newsletter Mensal',
            assunto: "Atualiza\xe7\xf5es jur\xeddicas - Mar\xe7o 2024",
            conteudo: "Confira as principais mudan\xe7as na legisla\xe7\xe3o...",
            status: 'rascunho',
            destinatarios: [
                'newsletter@exemplo.com'
            ],
            dataCriacao: new Date().toISOString()
        }
    ]);
    const [diarioBordo, setDiarioBordo] = (0, $kmRPR$react.useState)([
        {
            id: '1',
            titulo: "Reuni\xe3o com cliente",
            descricao: "Discuss\xe3o sobre estrat\xe9gia processual e pr\xf3ximos passos",
            categoria: 'reuniao',
            prioridade: 'alta',
            data: new Date().toISOString(),
            tags: [
                'estrategia',
                'cliente'
            ]
        },
        {
            id: '2',
            titulo: "Audi\xeancia Processo 123456",
            descricao: "Audi\xeancia de concilia\xe7\xe3o no F\xf3rum Central",
            categoria: 'audiencia',
            prioridade: 'alta',
            data: new Date().toISOString(),
            tags: [
                'conciliacao',
                'forum-central'
            ]
        },
        {
            id: '3',
            titulo: 'Protocolo de peticao inicial',
            descricao: 'Peticao inicial protocolada no sistema PJe',
            categoria: 'documento',
            prioridade: 'media',
            data: new Date().toISOString(),
            tags: [
                'peticao',
                'pje'
            ]
        }
    ]);
    const [analyticsData, setAnalyticsData] = (0, $kmRPR$react.useState)({
        acessosHoje: 47,
        acessosSemana: 312,
        acessosMes: 1248,
        clientesAtivos: 89,
        processosNovos: 12,
        faturamentoMes: 45000,
        topClientes: [
            {
                nome: 'Cliente A',
                acessos: 23
            },
            {
                nome: 'Cliente B',
                acessos: 18
            },
            {
                nome: 'Cliente C',
                acessos: 15
            },
            {
                nome: 'Cliente D',
                acessos: 12
            },
            {
                nome: 'Cliente E',
                acessos: 9
            }
        ],
        graficoAcessos: []
    });
    const [showEmailCampaignForm, setShowEmailCampaignForm] = (0, $kmRPR$react.useState)(false);
    const [showDiarioBordoForm, setShowDiarioBordoForm] = (0, $kmRPR$react.useState)(false);
    const [editingEmailCampaign, setEditingEmailCampaign] = (0, $kmRPR$react.useState)({});
    const [editingDiarioBordo, setEditingDiarioBordo] = (0, $kmRPR$react.useState)({});
    // Estados para filtros e busca
    const [clienteSearchTerm, setClienteSearchTerm] = (0, $kmRPR$react.useState)('');
    const [showClienteDropdown, setShowClienteDropdown] = (0, $kmRPR$react.useState)(false);
    const [selectedClienteForProcess, setSelectedClienteForProcess] = (0, $kmRPR$react.useState)(null);
    const [statusFilter, setStatusFilter] = (0, $kmRPR$react.useState)('todos');
    // Estados para exportação
    const [showExportModal, setShowExportModal] = (0, $kmRPR$react.useState)(false);
    const [exportType, setExportType] = (0, $kmRPR$react.useState)('clientes');
    const [exportFilters, setExportFilters] = (0, $kmRPR$react.useState)({
        status: '',
        dataInicio: '',
        dataFim: '',
        tribunal: '',
        faseProcessual: ''
    });
    // Estados para log de ações
    const [systemLogs, setSystemLogs] = (0, $kmRPR$react.useState)([]);
    const [showLogsModal, setShowLogsModal] = (0, $kmRPR$react.useState)(false);
    // Listas de opções
    const tribunais = [
        "TRT 1\xaa Regi\xe3o (RJ)",
        "TRT 2\xaa Regi\xe3o (SP)",
        "TRT 3\xaa Regi\xe3o (MG)",
        "TRT 4\xaa Regi\xe3o (RS)",
        "TRT 5\xaa Regi\xe3o (BA)",
        "TRT 6\xaa Regi\xe3o (PE)",
        "TRT 7\xaa Regi\xe3o (CE)",
        "TRT 8\xaa Regi\xe3o (PA/AP)",
        "TRT 9\xaa Regi\xe3o (PR)",
        "TRT 10\xaa Regi\xe3o (DF/TO)",
        "TRT 11\xaa Regi\xe3o (AM/RR)",
        "TRT 12\xaa Regi\xe3o (SC)",
        "TRT 13\xaa Regi\xe3o (PB)",
        "TRT 14\xaa Regi\xe3o (RO/AC)",
        "TRT 15\xaa Regi\xe3o (SP)",
        "TRT 16\xaa Regi\xe3o (MA)",
        "TRT 17\xaa Regi\xe3o (ES)",
        "TRT 18\xaa Regi\xe3o (GO)",
        "TRT 19\xaa Regi\xe3o (AL)",
        "TRT 20\xaa Regi\xe3o (SE)",
        "TRT 21\xaa Regi\xe3o (RN)",
        "TRT 22\xaa Regi\xe3o (PI)",
        "TRT 23\xaa Regi\xe3o (MT)",
        "TRT 24\xaa Regi\xe3o (MS)"
    ];
    // Etapas completas para uso administrativo interno
    const etapasJornadaPadrao = [
        // 🔵 FASE 1: CONHECIMENTO – 1ª INSTÂNCIA
        {
            id: 1,
            nome: "Distribui\xe7\xe3o",
            nomeExibicao: "Distribui\xe7\xe3o do Processo",
            descricao: "Protocolo realizado, aguardando cita\xe7\xe3o. Verifica\xe7\xe3o de andamento no tribunal.",
            icone: "\uD83D\uDCDD",
            concluida: false,
            ativa: true,
            observacoes: "Gatilho: Comprova\xe7\xe3o de cita\xe7\xe3o (AR, sistema ou oficial)"
        },
        {
            id: 2,
            nome: "Cita\xe7\xe3o",
            nomeExibicao: "Cita\xe7\xe3o/Notifica\xe7\xe3o",
            descricao: "R\xe9u citado / parte notificada. Agendar prazo para contesta\xe7\xe3o (15 dias \xfateis).",
            icone: "\uD83D\uDCEC",
            concluida: false,
            ativa: false,
            observacoes: "Lan\xe7ar prazo no sistema com alerta"
        },
        {
            id: 3,
            nome: "Contesta\xe7\xe3o",
            nomeExibicao: "Contesta\xe7\xe3o",
            descricao: "An\xe1lise de documentos, elabora\xe7\xe3o de defesa. Documentos: Procura\xe7\xe3o, defesa, comprobat\xf3rios.",
            icone: "\uD83D\uDEE1\uFE0F",
            concluida: false,
            ativa: false,
            observacoes: "Status: Em elabora\xe7\xe3o / protocolada"
        },
        {
            id: 4,
            nome: "Impugna\xe7\xe3o",
            nomeExibicao: "Impugna\xe7\xe3o \xe0 Contesta\xe7\xe3o",
            descricao: "Contra-argumentar pontos da contesta\xe7\xe3o (se autor).",
            icone: "\uD83D\uDCCB",
            concluida: false,
            ativa: false,
            observacoes: "Gatilho: Contesta\xe7\xe3o protocolada"
        },
        {
            id: 5,
            nome: "Audi\xeancia",
            nomeExibicao: "Audi\xeancia de Concilia\xe7\xe3o/Instru\xe7\xe3o",
            descricao: "Preparar testemunhas, treinamento do preposto, gera\xe7\xe3o de ata.",
            icone: "\uD83E\uDD1D",
            concluida: false,
            ativa: false,
            observacoes: 'Substatus: Com acordo | Sem acordo | Redesignada'
        },
        {
            id: 6,
            nome: "Raz\xf5es Finais",
            nomeExibicao: "Raz\xf5es Finais",
            descricao: "Raz\xf5es finais orais ou escritas ap\xf3s encerramento da instru\xe7\xe3o.",
            icone: "\uD83D\uDCC4",
            concluida: false,
            ativa: false,
            observacoes: "Prazo: Determinado em audi\xeancia ou via despacho"
        },
        {
            id: 7,
            nome: "Senten\xe7a",
            nomeExibicao: "Senten\xe7a",
            descricao: "Analisar conte\xfado, consultar viabilidade de recurso, comunica\xe7\xe3o ao cliente.",
            icone: "\u2696\uFE0F",
            concluida: false,
            ativa: false,
            observacoes: "Substatus: Total proced\xeancia | Parcial | Improced\xeancia"
        },
        // 🔴 FASE 2: RECURSAL – 2ª INSTÂNCIA
        {
            id: 8,
            nome: "An\xe1lise Recursal",
            nomeExibicao: "An\xe1lise Recursal",
            descricao: "Viabilidade do recurso (prazo x custo x estrat\xe9gia). Comunica\xe7\xe3o com cliente.",
            icone: "\uD83D\uDD0D",
            concluida: false,
            ativa: false,
            observacoes: "Autoriza\xe7\xe3o do cliente necess\xe1ria"
        },
        {
            id: 9,
            nome: "Recurso Ordin\xe1rio",
            nomeExibicao: "Recurso Ordin\xe1rio",
            descricao: "Interposi\xe7\xe3o de RO (8 dias \xfateis). Documentos: Guia de preparo, pe\xe7as essenciais.",
            icone: "\uD83D\uDCE4",
            concluida: false,
            ativa: false,
            observacoes: "Substatus: Aguardando contrarraz\xf5es"
        },
        {
            id: 10,
            nome: "Contrarraz\xf5es",
            nomeExibicao: "Contrarraz\xf5es ao RO",
            descricao: "Elabora\xe7\xe3o de contrarraz\xf5es no prazo legal (se for recorrido).",
            icone: "\uD83D\uDCDD",
            concluida: false,
            ativa: false,
            observacoes: 'Substatus: Pendente / Protocolada'
        },
        {
            id: 11,
            nome: 'Julgamento TRT',
            nomeExibicao: 'Julgamento no TRT',
            descricao: "Monitorar ac\xf3rd\xe3o. Status: Distribu\xeddo / Pautado / Julgado.",
            icone: "\uD83C\uDFDB\uFE0F",
            concluida: false,
            ativa: false,
            observacoes: "Substatus: Ac\xf3rd\xe3o favor\xe1vel | Desfavor\xe1vel | Parcial"
        },
        {
            id: 12,
            nome: "Embargos Declara\xe7\xe3o",
            nomeExibicao: "Embargos de Declara\xe7\xe3o",
            descricao: "Para ac\xf3rd\xe3o omisso, contradit\xf3rio ou obscuro (5 dias \xfateis).",
            icone: "\uD83D\uDCCB",
            concluida: false,
            ativa: false,
            observacoes: "Interpor para sanar omiss\xe3o e interromper prazo"
        },
        {
            id: 13,
            nome: 'Recurso Revista',
            nomeExibicao: 'Recurso de Revista (TST)',
            descricao: "Diverg\xeancia jurisprudencial, viola\xe7\xe3o direta \xe0 CF/CLT. Preparo rigoroso.",
            icone: "\uD83C\uDFDB\uFE0F",
            concluida: false,
            ativa: false,
            observacoes: "Status: Vi\xe1vel / Interposto / Admitido / Negado"
        },
        // ⚫ FASE 3: EXECUÇÃO
        {
            id: 14,
            nome: "Liquida\xe7\xe3o",
            nomeExibicao: "Liquida\xe7\xe3o",
            descricao: "C\xe1lculo de valores. Tipos: Por artigos | Por contador. Confer\xeancia e impugna\xe7\xe3o.",
            icone: "\uD83D\uDCB0",
            concluida: false,
            ativa: false,
            observacoes: "Status: Em c\xe1lculo / Homologada"
        },
        {
            id: 15,
            nome: "Impugna\xe7\xe3o Liquida\xe7\xe3o",
            nomeExibicao: "Impugna\xe7\xe3o \xe0 Liquida\xe7\xe3o",
            descricao: "Apontar erro de c\xe1lculo ou extrapola\xe7\xe3o de senten\xe7a (8 dias \xfateis).",
            icone: "\uD83D\uDCCA",
            concluida: false,
            ativa: false,
            observacoes: "Prazo: 8 dias \xfateis"
        },
        {
            id: 16,
            nome: "Execu\xe7\xe3o",
            nomeExibicao: "Execu\xe7\xe3o",
            descricao: 'Pedido de penhora, bloqueio via SISBAJUD, RENAJUD.',
            icone: "\uD83D\uDD28",
            concluida: false,
            ativa: false,
            observacoes: 'Status: Iniciada / Suspensa / Ativa'
        },
        {
            id: 17,
            nome: "Embargos Execu\xe7\xe3o",
            nomeExibicao: "Embargos \xe0 Execu\xe7\xe3o",
            descricao: "Defesa do devedor contra a execu\xe7\xe3o.",
            icone: "\uD83D\uDEE1\uFE0F",
            concluida: false,
            ativa: false,
            observacoes: 'Se devedor: prazo para defender-se'
        },
        {
            id: 18,
            nome: "Acordo Execu\xe7\xe3o",
            nomeExibicao: "Acordo em Execu\xe7\xe3o",
            descricao: "Elaborar minuta, homologar em ju\xedzo.",
            icone: "\uD83E\uDD1D",
            concluida: false,
            ativa: false,
            observacoes: "Status: Em negocia\xe7\xe3o / Formalizado"
        },
        {
            id: 19,
            nome: "Leil\xe3o",
            nomeExibicao: "Leil\xe3o / Adjudica\xe7\xe3o",
            descricao: "Avalia\xe7\xe3o, publica\xe7\xe3o de edital, leil\xe3o judicial. Oposi\xe7\xe3o, remi\xe7\xe3o.",
            icone: "\uD83D\uDD28",
            concluida: false,
            ativa: false,
            observacoes: "Etapas: Avalia\xe7\xe3o \u2192 Edital \u2192 Leil\xe3o"
        },
        // 🟣 FASE 4: ENCERRAMENTO
        {
            id: 20,
            nome: "Tr\xe2nsito Julgado",
            nomeExibicao: "Tr\xe2nsito em Julgado",
            descricao: "Certid\xe3o de tr\xe2nsito em julgado expedida.",
            icone: "\uD83D\uDCDC",
            concluida: false,
            ativa: false,
            observacoes: "Decis\xe3o definitiva"
        },
        {
            id: 21,
            nome: "Alvar\xe1s",
            nomeExibicao: "Alvar\xe1s Expedidos",
            descricao: "Alvar\xe1s expedidos e pagos.",
            icone: "\uD83D\uDCB3",
            concluida: false,
            ativa: false,
            observacoes: "Libera\xe7\xe3o de valores"
        },
        {
            id: 22,
            nome: 'Baixa Definitiva',
            nomeExibicao: 'Baixa Definitiva',
            descricao: 'Baixa definitiva do processo.',
            icone: "\uD83D\uDCCB",
            concluida: false,
            ativa: false,
            observacoes: 'Processo encerrado'
        },
        {
            id: 23,
            nome: 'Arquivamento',
            nomeExibicao: 'Arquivamento',
            descricao: 'Arquivamento definitivo do processo.',
            icone: "\uD83D\uDCC1",
            concluida: false,
            ativa: false,
            observacoes: 'Processo arquivado'
        }
    ];
    // Etapas simplificadas para exibição ao cliente
    const etapasClienteSimplificadas = [
        {
            id: 1,
            nome: 'Protocolo',
            nomeExibicao: 'Protocolo do Processo',
            descricao: "Processo protocolado na justi\xe7a e distribu\xeddo para an\xe1lise.",
            icone: "\uD83D\uDCDD",
            concluida: true,
            ativa: false
        },
        {
            id: 2,
            nome: "Cita\xe7\xe3o",
            nomeExibicao: "Cita\xe7\xe3o das Partes",
            descricao: "Notifica\xe7\xe3o oficial das partes envolvidas no processo.",
            icone: "\uD83D\uDCEC",
            concluida: true,
            ativa: false
        },
        {
            id: 3,
            nome: "Concilia\xe7\xe3o",
            nomeExibicao: "Tentativa de Concilia\xe7\xe3o",
            descricao: "Audi\xeancia para tentativa de acordo entre as partes.",
            icone: "\uD83E\uDD1D",
            concluida: true,
            ativa: false
        },
        {
            id: 4,
            nome: "Instru\xe7\xe3o",
            nomeExibicao: "Fase de Instru\xe7\xe3o",
            descricao: "Coleta de provas, depoimentos e documentos necess\xe1rios.",
            icone: "\uD83D\uDCCB",
            concluida: true,
            ativa: false
        },
        {
            id: 5,
            nome: "Senten\xe7a",
            nomeExibicao: "Senten\xe7a do Juiz",
            descricao: "Decis\xe3o judicial sobre o processo ap\xf3s an\xe1lise de todas as evid\xeancias.",
            icone: "\u2696\uFE0F",
            concluida: false,
            ativa: true
        },
        {
            id: 6,
            nome: 'Finalizado',
            nomeExibicao: 'Processo Finalizado',
            descricao: "Processo conclu\xeddo com sucesso e arquivado.",
            icone: "\u2705",
            concluida: false,
            ativa: false
        }
    ];
    // Carregar dados do banco de dados via API apenas após login
    (0, $kmRPR$react.useEffect)(()=>{
        if (isLoggedIn) loadDataFromAPI();
    }, [
        isLoggedIn
    ]);
    const loadDataFromAPI = async ()=>{
        try {
            console.log("\uD83D\uDD04 Carregando dados da API...");
            // Carregar clientes
            const clientesResponse = await (0, $1c107765b37ed233$export$7f9256869ac7089d)('/api/admin/clientes', {
                headers: {
                    'Authorization': 'Bearer gabriela2024'
                }
            });
            if (clientesResponse.ok) {
                const clientesData = await clientesResponse.json();
                console.log("\u2705 Clientes carregados:", clientesData.data?.length || 0);
                // Converter dados do banco para o formato do frontend
                const clientesConvertidos = (clientesData.data || []).map((cliente)=>({
                        id: cliente.id.toString(),
                        nome: cliente.nome,
                        cpf: cliente.cpf,
                        telefone: cliente.telefone || '',
                        email: cliente.email || '',
                        endereco: cliente.endereco || '',
                        sexo: 'M',
                        status: 'ativo',
                        observacoes: '',
                        dataCadastro: cliente.data_cadastro || new Date().toISOString(),
                        acessos: []
                    }));
                setClientes(clientesConvertidos);
                console.log("\uD83D\uDC65 Clientes convertidos:", clientesConvertidos.length);
            } else console.warn("\u26A0\uFE0F Erro ao carregar clientes da API");
            // Carregar processos (através dos clientes)
            const processosData = [];
            const clientesAtuais = clientes.length > 0 ? clientes : JSON.parse(localStorage.getItem('clientes') || '[]');
            for (const cliente of clientesAtuais)try {
                const processosResponse = await (0, $1c107765b37ed233$export$7f9256869ac7089d)(`/api/processos/${cliente.cpf}`);
                if (processosResponse.ok) {
                    const clienteProcessos = await processosResponse.json();
                    if (Array.isArray(clienteProcessos) && clienteProcessos.length > 0) {
                        const processosConvertidos = clienteProcessos.map((p)=>({
                                id: p.id?.toString() || Date.now().toString(),
                                clienteId: cliente.id,
                                numeroProcesso: p.numero || p.numero_processo || '',
                                tipoAcao: p.tipo || p.tipo_acao || 'Trabalhista',
                                tribunal: p.tribunal || 'TRT',
                                vara: p.vara || 'Vara do Trabalho',
                                dataDistribuicao: p.data_distribuicao || p.data_inicio || new Date().toLocaleDateString('pt-BR'),
                                valorCausa: p.valor || p.valor_causa || 'R$ 0,00',
                                status: p.status || 'Ativo',
                                faseProcessual: p.fase_processual || 'Protocolo',
                                parteContraria: p.reu || p.parte_contraria || '',
                                advogadoContrario: p.advogado_contrario || '',
                                observacoes: p.observacoes || '',
                                proximaAudiencia: p.proxima_audiencia || '',
                                documentos: [],
                                atualizacoes: [],
                                audiencias: [],
                                jornada: {
                                    etapaAtual: 1,
                                    etapas: [
                                        ...etapasClienteSimplificadas
                                    ],
                                    progresso: 0
                                }
                            }));
                        processosData.push(...processosConvertidos);
                    }
                }
            } catch (error) {
                console.warn(`Erro ao carregar processos do cliente ${cliente.cpf}:`, error);
            }
            setProcessos(processosData);
            console.log("\uD83D\uDCC4 Processos carregados:", processosData.length);
            // Honorários podem ser mantidos no localStorage por enquanto
            const honorariosData = localStorage.getItem('honorarios');
            if (honorariosData) setHonorarios(JSON.parse(honorariosData));
        } catch (error) {
            console.error("\u274C Erro ao carregar dados da API:", error);
            // Fallback para localStorage em caso de erro
            const clientesData = localStorage.getItem('clientes');
            const processosData = localStorage.getItem('processos');
            const honorariosData = localStorage.getItem('honorarios');
            if (clientesData) setClientes(JSON.parse(clientesData));
            if (processosData) setProcessos(JSON.parse(processosData));
            if (honorariosData) setHonorarios(JSON.parse(honorariosData));
        }
    };
    // Calcular estatísticas
    (0, $kmRPR$react.useEffect)(()=>{
        calculateStats();
    }, [
        clientes,
        processos,
        honorarios
    ]);
    // Funções de persistência
    const saveClientes = async (newClientes)=>{
        try {
            // Atualizar no banco de dados via API
            for (const cliente of newClientes){
                // Verificar se é um cliente novo (não existe na lista atual)
                const isNewCliente = !clientes.find((c)=>c.id === cliente.id);
                if (isNewCliente) {
                    console.log('Salvando novo cliente no banco:', cliente.nome, cliente.cpf);
                    // Enviar dados corretos para a API
                    const response = await (0, $1c107765b37ed233$export$7f9256869ac7089d)('/api/admin/clientes', {
                        method: 'POST',
                        headers: {
                            'Authorization': 'Bearer gabriela2024'
                        },
                        body: JSON.stringify({
                            cpf: cliente.cpf,
                            nome: cliente.nome,
                            email: cliente.email,
                            telefone: cliente.telefone
                        })
                    });
                    if (response.ok) {
                        const result = await response.json();
                        console.log('Cliente salvo com sucesso:', result);
                    } else console.error('Erro ao salvar cliente na API:', response.status);
                }
            }
            setClientes(newClientes);
            // Manter backup no localStorage
            localStorage.setItem('clientes', JSON.stringify(newClientes));
        } catch (error) {
            console.error('Erro ao salvar clientes:', error);
            // Fallback para localStorage
            localStorage.setItem('clientes', JSON.stringify(newClientes));
            setClientes(newClientes);
        }
    };
    const saveProcessos = async (newProcessos)=>{
        try {
            console.log('saveProcessos chamado com:', newProcessos.length, 'processos');
            console.log('Processos atuais:', processos.length);
            // Atualizar no banco de dados via API
            for (const processo of newProcessos){
                console.log('Processando processo:', processo.id, processo.numeroProcesso);
                const isNewProcess = processo.id && !processos.find((p)=>p.id === processo.id);
                console.log("\xc9 novo processo?", isNewProcess);
                if (isNewProcess) {
                    // Novo processo
                    console.log('Criando novo processo via API:', processo.numeroProcesso);
                    const response = await (0, $1c107765b37ed233$export$7f9256869ac7089d)('/api/admin/processos', {
                        method: 'POST',
                        headers: {
                            'Authorization': 'Bearer gabriela2024'
                        },
                        body: JSON.stringify({
                            cliente_id: processo.clienteId,
                            numero_processo: processo.numeroProcesso,
                            tipo_acao: processo.tipoAcao,
                            tribunal: processo.tribunal,
                            vara: processo.vara,
                            data_distribuicao: processo.dataDistribuicao,
                            valor_causa: processo.valorCausa,
                            status: processo.status,
                            fase_processual: processo.faseProcessual,
                            parte_contraria: processo.parteContraria,
                            advogado_contrario: processo.advogadoContrario,
                            observacoes: processo.observacoes,
                            proxima_audiencia: processo.proximaAudiencia
                        })
                    });
                    console.log('Resposta da API para novo processo:', response.status);
                    if (!response.ok) {
                        const errorText = await response.text();
                        console.error('Erro na API:', errorText);
                        throw new Error(`Erro na API: ${response.status} - ${errorText}`);
                    }
                    const result = await response.json();
                    console.log('Processo criado com sucesso:', result);
                } else if (processo.id && processos.find((p)=>p.id === processo.id)) // Processo existente - atualizar
                await (0, $1c107765b37ed233$export$7f9256869ac7089d)('/api/admin/atualizar-processo', {
                    method: 'PUT',
                    headers: {
                        'Authorization': 'Bearer gabriela2024'
                    },
                    body: JSON.stringify({
                        id: processo.id,
                        cliente_id: processo.clienteId,
                        numero_processo: processo.numeroProcesso,
                        tipo_acao: processo.tipoAcao,
                        tribunal: processo.tribunal,
                        vara: processo.vara,
                        data_distribuicao: processo.dataDistribuicao,
                        valor_causa: processo.valorCausa,
                        status: processo.status,
                        fase_processual: processo.faseProcessual,
                        parte_contraria: processo.parteContraria,
                        advogado_contrario: processo.advogadoContrario,
                        observacoes: processo.observacoes,
                        proxima_audiencia: processo.proximaAudiencia
                    })
                });
            }
            setProcessos(newProcessos);
            // Manter backup no localStorage
            localStorage.setItem('processos', JSON.stringify(newProcessos));
        } catch (error) {
            console.error('Erro ao salvar processos:', error);
            // Fallback para localStorage
            localStorage.setItem('processos', JSON.stringify(newProcessos));
            setProcessos(newProcessos);
        }
    };
    const saveHonorarios = (newHonorarios)=>{
        localStorage.setItem('honorarios', JSON.stringify(newHonorarios));
        setHonorarios(newHonorarios);
    };
    const calculateStats = ()=>{
        const totalClientes = clientes.length;
        const totalProcessos = processos.length;
        const processosAtivos = processos.filter((p)=>p.status === 'Ativo').length;
        const processosSuspensos = processos.filter((p)=>p.status === 'Suspenso').length;
        const processosFinalizados = processos.filter((p)=>p.status === 'Finalizado').length;
        const clientesComProcesso = new Set(processos.map((p)=>p.clienteId));
        const clientesSemProcesso = totalClientes - clientesComProcesso.size;
        const faturamentoMensal = honorarios.filter((h)=>h.status === 'Pago').reduce((total, h)=>total + h.valorTotal, 0);
        const inadimplencia = honorarios.filter((h)=>h.status === 'Atrasado').reduce((total, h)=>total + h.valorTotal, 0);
        setStats({
            totalClientes: totalClientes,
            totalProcessos: totalProcessos,
            processosAtivos: processosAtivos,
            processosSuspensos: processosSuspensos,
            processosFinalizados: processosFinalizados,
            clientesSemProcesso: clientesSemProcesso,
            faturamentoMensal: faturamentoMensal,
            inadimplencia: inadimplencia
        });
    };
    // Funções de autenticação
    const handleLogin = (e)=>{
        e.preventDefault();
        if (username === 'admin' && password === 'gabriela2024') {
            setIsLoggedIn(true);
            setUsername('');
            setPassword('');
        } else alert("Usu\xe1rio ou senha incorretos!");
    };
    // Funções de formatação
    const formatCPF = (value)=>{
        const numbers = value.replace(/\D/g, '');
        if (numbers.length <= 11) return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
        return value;
    };
    const formatPhone = (value)=>{
        const numbers = value.replace(/\D/g, '');
        if (numbers.length <= 11) {
            if (numbers.length === 11) return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            else if (numbers.length === 10) return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        }
        return value;
    };
    const formatCurrency = (value)=>{
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    };
    const formatCurrencyInput = (value)=>{
        const numbers = value.replace(/\D/g, '');
        const amount = parseFloat(numbers) / 100;
        if (isNaN(amount)) return 'R$ 0,00';
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(amount);
    };
    const formatProcessNumber = (value)=>{
        const numbers = value.replace(/\D/g, '');
        if (numbers.length <= 20) return numbers.replace(/(\d{7})(\d{2})(\d{4})(\d{1})(\d{2})(\d{4})/, '$1-$2.$3.$4.$5.$6');
        return value;
    };
    // Funções de inicialização de formulários
    const initNewCliente = ()=>{
        setEditingCliente({
            nome: '',
            cpf: '',
            telefone: '',
            email: '',
            endereco: '',
            sexo: undefined,
            status: 'ativo',
            observacoes: '',
            acessos: []
        });
        setShowClienteForm(true);
    };
    const initNewProcesso = ()=>{
        setEditingProcesso({
            numeroProcesso: '',
            tipoAcao: '',
            tribunal: '',
            vara: '',
            dataDistribuicao: '',
            valorCausa: '',
            status: 'Ativo',
            faseProcessual: 'Protocolo',
            parteContraria: '',
            advogadoContrario: '',
            observacoes: '',
            proximaAudiencia: '',
            documentos: [],
            atualizacoes: [],
            audiencias: [],
            jornada: {
                etapaAtual: 1,
                etapas: [
                    ...etapasClienteSimplificadas
                ],
                progresso: 0
            }
        });
        setSelectedFiles([]);
        setShowProcessoForm(true);
    };
    const initNewAtualizacao = ()=>{
        setEditingAtualizacao({
            tipo: 'observacao',
            descricao: '',
            usuario: 'Admin'
        });
        setShowAtualizacaoForm(true);
    };
    const initNewAudiencia = ()=>{
        setEditingAudiencia({
            data: '',
            hora: '',
            tipo: 'Conciliacao',
            local: '',
            resultado: '',
            observacoes: '',
            anexos: []
        });
        setShowAudienciaForm(true);
    };
    const initNewHonorario = ()=>{
        setEditingHonorario({
            tipo: 'Contratado',
            valorTotal: 0,
            formaPagamento: 'Boleto',
            parcelamento: [],
            status: 'Pendente',
            observacoes: ''
        });
        setShowHonorarioForm(true);
    };
    // Fechar dropdown de cliente ao clicar fora
    (0, $kmRPR$react.useEffect)(()=>{
        const handleClickOutside = (event)=>{
            if (showClienteDropdown && !event.target.closest('.relative')) setShowClienteDropdown(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return ()=>document.removeEventListener('mousedown', handleClickOutside);
    }, [
        showClienteDropdown
    ]);
    // Funções de salvamento
    const handleSaveCliente = async ()=>{
        if (!editingCliente.nome || !editingCliente.cpf || !editingCliente.sexo) {
            alert("Nome, CPF e Sexo s\xe3o obrigat\xf3rios!");
            return;
        }
        // Validação de CPF duplicado - verificar no backend
        try {
            if (!editingCliente.id) {
                // Para novo cliente, verificar se CPF já existe no banco
                const checkResponse = await (0, $1c107765b37ed233$export$7f9256869ac7089d)(`/api/admin/clientes/check-cpf/${editingCliente.cpf}`, {
                    headers: {
                        'Authorization': 'Bearer gabriela2024'
                    }
                });
                if (checkResponse.ok) {
                    const checkResult = await checkResponse.json();
                    if (checkResult.exists) {
                        alert(`J\xe1 existe um cliente cadastrado com o CPF ${editingCliente.cpf}. Cliente: ${checkResult.nome}`);
                        return;
                    }
                }
            } else {
                // Para edição, verificar se o CPF não pertence a outro cliente
                const cpfExistente = clientes.find((c)=>c.cpf === editingCliente.cpf && c.id !== editingCliente.id);
                if (cpfExistente) {
                    alert(`J\xe1 existe outro cliente cadastrado com o CPF ${editingCliente.cpf}. Cliente: ${cpfExistente.nome}`);
                    return;
                }
            }
        } catch (error) {
            console.error('Erro ao verificar CPF duplicado:', error);
            // Fallback para validação local
            const cpfExistente = clientes.find((c)=>c.cpf === editingCliente.cpf && (!editingCliente.id || c.id !== editingCliente.id));
            if (cpfExistente) {
                alert(`J\xe1 existe um cliente cadastrado com o CPF ${editingCliente.cpf}. Cliente: ${cpfExistente.nome}`);
                return;
            }
        }
        const now = new Date().toISOString();
        if (editingCliente.id) {
            const updatedClientes = clientes.map((c)=>c.id === editingCliente.id ? {
                    ...editingCliente
                } : c);
            saveClientes(updatedClientes);
            logAction('Atualizar Cliente', 'cliente', editingCliente.id, `Cliente ${editingCliente.nome} atualizado`);
        } else {
            const newCliente = {
                ...editingCliente,
                id: Date.now().toString(),
                dataCadastro: now,
                acessos: []
            };
            saveClientes([
                ...clientes,
                newCliente
            ]);
            logAction('Criar Cliente', 'cliente', newCliente.id, `Novo cliente ${newCliente.nome} cadastrado`);
        }
        setShowClienteForm(false);
        setEditingCliente({});
    };
    const handleSaveProcesso = ()=>{
        if (!editingProcesso.clienteId || !editingProcesso.numeroProcesso) {
            alert("Cliente e N\xfamero do Processo s\xe3o obrigat\xf3rios!");
            return;
        }
        const now = new Date().toISOString();
        const documentos = selectedFiles.map((file)=>({
                id: Date.now().toString() + Math.random(),
                nome: file.name,
                tipo: file.type,
                tamanho: file.size,
                dataUpload: now,
                url: URL.createObjectURL(file)
            }));
        if (editingProcesso.id) {
            const updatedProcessos = processos.map((p)=>{
                if (p.id === editingProcesso.id) {
                    // Atualizar jornada baseada na fase processual
                    let jornada = p.jornada || {
                        etapaAtual: 1,
                        etapas: [
                            ...etapasClienteSimplificadas
                        ],
                        progresso: 16.7
                    };
                    // Encontrar a etapa correspondente à fase processual
                    const faseProcessual = editingProcesso.faseProcessual;
                    const etapaIndex = jornada.etapas.findIndex((e)=>e.nome === faseProcessual);
                    if (etapaIndex !== -1) {
                        // Marcar todas as etapas anteriores como concluídas
                        jornada.etapas.forEach((etapa, index)=>{
                            if (index < etapaIndex) {
                                etapa.concluida = true;
                                etapa.ativa = false;
                                if (!etapa.dataConclusao) etapa.dataConclusao = now.split('T')[0].split('-').reverse().join('/');
                            } else if (index === etapaIndex) {
                                etapa.concluida = false;
                                etapa.ativa = true;
                                if (!etapa.dataInicio) etapa.dataInicio = now.split('T')[0].split('-').reverse().join('/');
                            } else {
                                etapa.concluida = false;
                                etapa.ativa = false;
                            }
                        });
                        jornada.etapaAtual = etapaIndex + 1;
                        jornada.progresso = (etapaIndex + 1) / jornada.etapas.length * 100;
                    }
                    return {
                        ...editingProcesso,
                        documentos: [
                            ...editingProcesso.documentos || [],
                            ...documentos
                        ],
                        jornada: jornada,
                        atualizacoes: [
                            ...editingProcesso.atualizacoes || [],
                            {
                                id: Date.now().toString(),
                                data: now,
                                tipo: 'fase',
                                descricao: `Fase processual atualizada para: ${faseProcessual}`,
                                usuario: 'Admin'
                            }
                        ]
                    };
                }
                return p;
            });
            saveProcessos(updatedProcessos);
            logAction('Atualizar Processo', 'processo', editingProcesso.id, `Processo ${editingProcesso.numeroProcesso} do cliente ${getClienteNome(editingProcesso.clienteId)} atualizado`);
        } else {
            const newProcesso = {
                ...editingProcesso,
                id: Date.now().toString(),
                documentos: documentos,
                atualizacoes: [
                    {
                        id: Date.now().toString(),
                        data: now,
                        tipo: 'status',
                        descricao: 'Processo criado',
                        usuario: 'Admin'
                    }
                ],
                audiencias: [],
                jornada: {
                    etapaAtual: 1,
                    etapas: [
                        ...etapasClienteSimplificadas
                    ],
                    progresso: 16.7
                }
            };
            saveProcessos([
                ...processos,
                newProcesso
            ]);
            logAction('Criar Processo', 'processo', newProcesso.id, `Novo processo ${newProcesso.numeroProcesso} cadastrado para ${getClienteNome(editingProcesso.clienteId)}`);
        }
        setShowProcessoForm(false);
        setEditingProcesso({});
        setSelectedFiles([]);
        setSelectedClienteForProcess(null);
        setClienteSearchTerm('');
    };
    // Função para atualização em lote
    const handleBatchUpdate = ()=>{
        if (!batchUpdateData.input.trim() || !batchUpdateData.descricao.trim()) {
            alert("Campo de entrada e descri\xe7\xe3o s\xe3o obrigat\xf3rios!");
            return;
        }
        if (batchUpdateData.tipo === 'fase' && !batchUpdateData.novaFase) {
            alert("Nova fase \xe9 obrigat\xf3ria para mudan\xe7a de fase!");
            return;
        }
        // Processar entrada (CPF, nome ou número de processo)
        const entradas = batchUpdateData.input.split('\n').map((linha)=>linha.trim()).filter((linha)=>linha);
        let processosEncontrados = [];
        entradas.forEach((entrada)=>{
            // Buscar por CPF
            const clientePorCpf = clientes.find((c)=>c.cpf.replace(/\D/g, '') === entrada.replace(/\D/g, ''));
            if (clientePorCpf) {
                const processosCliente = processos.filter((p)=>p.clienteId === clientePorCpf.id);
                processosEncontrados.push(...processosCliente);
                return;
            }
            // Buscar por nome do cliente
            const clientePorNome = clientes.find((c)=>c.nome.toLowerCase().includes(entrada.toLowerCase()));
            if (clientePorNome) {
                const processosCliente = processos.filter((p)=>p.clienteId === clientePorNome.id);
                processosEncontrados.push(...processosCliente);
                return;
            }
            // Buscar por número do processo
            const processoPorNumero = processos.find((p)=>p.numeroProcesso.includes(entrada));
            if (processoPorNumero) processosEncontrados.push(processoPorNumero);
        });
        // Remover duplicatas
        processosEncontrados = processosEncontrados.filter((processo, index, self)=>index === self.findIndex((p)=>p.id === processo.id));
        if (processosEncontrados.length === 0) {
            alert('Nenhum processo encontrado com os dados informados!');
            return;
        }
        const confirmacao = confirm(`Foram encontrados ${processosEncontrados.length} processo(s). Deseja continuar com a atualiza\xe7\xe3o em lote?`);
        if (!confirmacao) return;
        const now = new Date().toISOString();
        const novaAtualizacao = {
            id: Date.now().toString(),
            tipo: batchUpdateData.tipo,
            descricao: batchUpdateData.descricao,
            data: now,
            usuario: 'Admin',
            novaFase: batchUpdateData.tipo === 'fase' ? batchUpdateData.novaFase : undefined
        };
        // Aplicar atualização a todos os processos encontrados
        const updatedProcessos = processos.map((p)=>{
            const processoEncontrado = processosEncontrados.find((pe)=>pe.id === p.id);
            if (processoEncontrado) {
                const updatedProcesso = {
                    ...p
                };
                updatedProcesso.atualizacoes = updatedProcesso.atualizacoes || [];
                updatedProcesso.atualizacoes.push({
                    ...novaAtualizacao,
                    id: `${Date.now()}-${p.id}`
                });
                // Atualizar status ou fase se necessário
                if (batchUpdateData.tipo === 'status' && batchUpdateData.descricao.includes('status:')) {
                    const novoStatus = batchUpdateData.descricao.split('status:')[1]?.trim();
                    if (novoStatus) updatedProcesso.status = novoStatus;
                }
                if (batchUpdateData.tipo === 'fase' && batchUpdateData.novaFase) {
                    updatedProcesso.faseProcessual = batchUpdateData.novaFase;
                    // Atualizar jornada se existir
                    if (updatedProcesso.jornada) {
                        const etapaIndex = updatedProcesso.jornada.etapas.findIndex((e)=>e.nome.toLowerCase() === batchUpdateData.novaFase.toLowerCase());
                        if (etapaIndex !== -1) {
                            updatedProcesso.jornada.etapas.forEach((etapa, index)=>{
                                if (index < etapaIndex) {
                                    etapa.concluida = true;
                                    etapa.ativa = false;
                                    if (!etapa.dataConclusao) etapa.dataConclusao = now.split('T')[0].split('-').reverse().join('/');
                                } else if (index === etapaIndex) {
                                    etapa.concluida = false;
                                    etapa.ativa = true;
                                    if (!etapa.dataInicio) etapa.dataInicio = now.split('T')[0].split('-').reverse().join('/');
                                } else {
                                    etapa.concluida = false;
                                    etapa.ativa = false;
                                }
                            });
                            updatedProcesso.jornada.etapaAtual = etapaIndex + 1;
                            updatedProcesso.jornada.progresso = (etapaIndex + 1) / updatedProcesso.jornada.etapas.length * 100;
                        }
                    }
                }
                return updatedProcesso;
            }
            return p;
        });
        saveProcessos(updatedProcessos);
        // Salvar atualizações no localStorage para sincronização com área do cliente
        const todasAtualizacoes = JSON.parse(localStorage.getItem('atualizacoes') || '[]');
        processosEncontrados.forEach((processo)=>{
            todasAtualizacoes.push({
                ...novaAtualizacao,
                id: `${Date.now()}-${processo.id}`,
                numeroProcesso: processo.numeroProcesso,
                clienteId: processo.clienteId
            });
        });
        localStorage.setItem('atualizacoes', JSON.stringify(todasAtualizacoes));
        logAction("Atualiza\xe7\xe3o em Lote", 'processo', 'batch', `${processosEncontrados.length} processos atualizados: ${batchUpdateData.descricao}`);
        alert(`Atualiza\xe7\xe3o aplicada com sucesso em ${processosEncontrados.length} processo(s)!`);
        setShowBatchUpdateForm(false);
        setBatchUpdateData({
            input: '',
            tipo: 'observacao',
            descricao: '',
            novaFase: '',
            numeroProcessos: ''
        });
    };
    const handleSaveAtualizacao = ()=>{
        if (!selectedProcessoId || !editingAtualizacao.descricao) {
            alert("Processo e descri\xe7\xe3o s\xe3o obrigat\xf3rios!");
            return;
        }
        if (editingAtualizacao.tipo === 'fase' && !editingAtualizacao.novaFase) {
            alert("Nova fase \xe9 obrigat\xf3ria para mudan\xe7a de fase!");
            return;
        }
        const now = new Date().toISOString();
        const novaAtualizacao = {
            ...editingAtualizacao,
            id: Date.now().toString(),
            data: now,
            usuario: 'Admin'
        };
        const updatedProcessos = processos.map((p)=>{
            if (p.id === selectedProcessoId) {
                const atualizacoes = [
                    ...p.atualizacoes || [],
                    novaAtualizacao
                ];
                // Atualizar fase processual se necessário
                let updatedProcesso = {
                    ...p,
                    atualizacoes: atualizacoes
                };
                if (editingAtualizacao.tipo === 'fase' && editingAtualizacao.novaFase) {
                    updatedProcesso.faseProcessual = editingAtualizacao.novaFase;
                    // Atualizar jornada
                    const novaEtapaIndex = updatedProcesso.jornada.etapas.findIndex((e)=>e.nome === editingAtualizacao.novaFase);
                    if (novaEtapaIndex !== -1) {
                        // Marcar etapas anteriores como concluídas
                        updatedProcesso.jornada.etapas = updatedProcesso.jornada.etapas.map((etapa, index)=>({
                                ...etapa,
                                concluida: index <= novaEtapaIndex,
                                ativa: index === novaEtapaIndex,
                                dataConclusao: index < novaEtapaIndex ? now : undefined
                            }));
                        updatedProcesso.jornada.etapaAtual = novaEtapaIndex + 1;
                        updatedProcesso.jornada.progresso = (novaEtapaIndex + 1) / updatedProcesso.jornada.etapas.length * 100;
                    }
                }
                return updatedProcesso;
            }
            return p;
        });
        saveProcessos(updatedProcessos);
        logAction('Atualizar Processo', 'processo', selectedProcessoId, `Atualiza\xe7\xe3o adicionada: ${editingAtualizacao.descricao}`);
        setShowAtualizacaoForm(false);
        setEditingAtualizacao({});
        setSelectedProcessoId('');
    };
    const handleNotificarCliente = ()=>{
        if (!selectedProcessoId || !editingAtualizacao.descricao) {
            alert("Processo e descri\xe7\xe3o s\xe3o obrigat\xf3rios para notificar o cliente!");
            return;
        }
        const processo = processos.find((p)=>p.id === selectedProcessoId);
        const cliente = clientes.find((c)=>c.id === processo?.clienteId);
        if (!processo || !cliente) {
            alert("Processo ou cliente n\xe3o encontrado!");
            return;
        }
        const tratamento = cliente.sexo === 'M' ? 'Sr.' : 'Sra.';
        const evento = editingAtualizacao.tipo === 'fase' ? `mudan\xe7a de fase para ${editingAtualizacao.novaFase}` : editingAtualizacao.tipo;
        const mensagem = `${tratamento} ${cliente.nome}, informamos que houve uma atualiza\xe7\xe3o no seu processo ${processo.numeroProcesso}, onde ocorreu o evento: ${evento}. Descri\xe7\xe3o: ${editingAtualizacao.descricao}`;
        const whatsappUrl = `https://wa.me/55${cliente.telefone.replace(/\D/g, '')}?text=${encodeURIComponent(mensagem)}`;
        window.open(whatsappUrl, '_blank');
        // Log da ação
        logAction('Notificar Cliente', 'cliente', cliente.id, `Notifica\xe7\xe3o enviada via WhatsApp para ${cliente.nome}`);
    };
    const handleSaveAudiencia = ()=>{
        if (!selectedProcessoId || !editingAudiencia.data) {
            alert("Processo e data s\xe3o obrigat\xf3rios!");
            return;
        }
        const novaAudiencia = {
            ...editingAudiencia,
            id: Date.now().toString(),
            anexos: []
        };
        const updatedProcessos = processos.map((p)=>{
            if (p.id === selectedProcessoId) return {
                ...p,
                audiencias: [
                    ...p.audiencias || [],
                    novaAudiencia
                ],
                atualizacoes: [
                    ...p.atualizacoes || [],
                    {
                        id: Date.now().toString(),
                        data: new Date().toISOString(),
                        tipo: 'audiencia',
                        descricao: `Audi\xeancia de ${editingAudiencia.tipo} agendada para ${editingAudiencia.data}`,
                        usuario: 'Admin'
                    }
                ]
            };
            return p;
        });
        saveProcessos(updatedProcessos);
        setShowAudienciaForm(false);
        setEditingAudiencia({});
        setSelectedProcessoId('');
    };
    const handleSaveHonorario = ()=>{
        if (!editingHonorario.clienteId || !editingHonorario.valorTotal) {
            alert("Cliente e valor s\xe3o obrigat\xf3rios!");
            return;
        }
        const now = new Date().toISOString();
        const newHonorario = {
            ...editingHonorario,
            id: Date.now().toString(),
            dataContratacao: now
        };
        saveHonorarios([
            ...honorarios,
            newHonorario
        ]);
        setShowHonorarioForm(false);
        setEditingHonorario({});
    };
    // Funções para visualizar detalhes
    const handleViewCliente = (cliente)=>{
        setSelectedCliente(cliente);
        setShowClienteDetails(true);
    };
    const handleViewProcesso = (processo)=>{
        setSelectedProcesso(processo);
        setShowProcessoDetails(true);
    };
    // Funções de edição e exclusão
    const handleEditCliente = (cliente)=>{
        setEditingCliente(cliente);
        setShowClienteForm(true);
    };
    const handleEditProcesso = (processo)=>{
        setEditingProcesso(processo);
        setShowProcessoForm(true);
    };
    const handleDeleteCliente = (id)=>{
        const cliente = clientes.find((c)=>c.id === id);
        if (confirm('Tem certeza que deseja excluir este cliente?')) {
            const updatedClientes = clientes.filter((c)=>c.id !== id);
            saveClientes(updatedClientes);
            const updatedProcessos = processos.filter((p)=>p.clienteId !== id);
            saveProcessos(updatedProcessos);
            logAction('Excluir Cliente', 'cliente', id, `Cliente ${cliente?.nome} exclu\xeddo`);
        }
    };
    const handleDeleteProcesso = (id)=>{
        const processo = processos.find((p)=>p.id === id);
        if (confirm('Tem certeza que deseja excluir este processo?')) {
            const updatedProcessos = processos.filter((p)=>p.id !== id);
            saveProcessos(updatedProcessos);
            logAction('Excluir Processo', 'processo', id, `Processo ${processo?.numeroProcesso} exclu\xeddo`);
        }
    };
    const getClienteNome = (clienteId)=>{
        const cliente = clientes.find((c)=>c.id === clienteId);
        return cliente ? cliente.nome : "Cliente n\xe3o encontrado";
    };
    // Função de exportação de dados
    const handleExportData = ()=>{
        let dataToExport = [];
        let headers = [];
        let filename = '';
        switch(exportType){
            case 'clientes':
                headers = [
                    'Nome',
                    'CPF',
                    'Email',
                    'Telefone',
                    'Data Cadastro'
                ];
                dataToExport = clientes.map((cliente)=>[
                        cliente.nome,
                        cliente.cpf,
                        cliente.email,
                        cliente.telefone,
                        new Date(cliente.dataCadastro).toLocaleDateString('pt-BR')
                    ]);
                filename = 'clientes.csv';
                break;
            case 'processos':
                headers = [
                    'Cliente',
                    "N\xfamero",
                    "Tipo A\xe7\xe3o",
                    'Tribunal',
                    'Status',
                    'Fase',
                    "Data Distribui\xe7\xe3o"
                ];
                dataToExport = processos.filter((processo)=>{
                    if (exportFilters.status && processo.status !== exportFilters.status) return false;
                    if (exportFilters.tribunal && processo.tribunal !== exportFilters.tribunal) return false;
                    if (exportFilters.faseProcessual && processo.faseProcessual !== exportFilters.faseProcessual) return false;
                    if (exportFilters.dataInicio && processo.dataDistribuicao < exportFilters.dataInicio) return false;
                    if (exportFilters.dataFim && processo.dataDistribuicao > exportFilters.dataFim) return false;
                    return true;
                }).map((processo)=>[
                        getClienteNome(processo.clienteId),
                        processo.numeroProcesso,
                        processo.tipoAcao,
                        processo.tribunal,
                        processo.status,
                        processo.faseProcessual,
                        new Date(processo.dataDistribuicao).toLocaleDateString('pt-BR')
                    ]);
                filename = 'processos.csv';
                break;
            case 'honorarios':
                headers = [
                    'Cliente',
                    'Tipo',
                    'Valor Total',
                    'Status',
                    'Forma Pagamento'
                ];
                dataToExport = honorarios.map((honorario)=>[
                        getClienteNome(honorario.clienteId || ''),
                        honorario.tipo,
                        `R$ ${honorario.valorTotal.toLocaleString('pt-BR', {
                            minimumFractionDigits: 2
                        })}`,
                        honorario.status,
                        honorario.formaPagamento
                    ]);
                filename = 'honorarios.csv';
                break;
            case 'audiencias':
                headers = [
                    'Cliente',
                    'Processo',
                    'Data',
                    'Tipo',
                    'Local',
                    'Resultado'
                ];
                dataToExport = processos.flatMap((processo)=>(processo.audiencias || []).map((audiencia)=>[
                            getClienteNome(processo.clienteId),
                            processo.numeroProcesso,
                            new Date(audiencia.data).toLocaleDateString('pt-BR'),
                            audiencia.tipo,
                            audiencia.local,
                            audiencia.resultado
                        ]));
                filename = 'audiencias.csv';
                break;
        }
        // Criar CSV
        const csvContent = [
            headers,
            ...dataToExport
        ].map((row)=>row.map((field)=>`"${field}"`).join(',')).join('\n');
        // Download do arquivo
        const blob = new Blob([
            csvContent
        ], {
            type: 'text/csv;charset=utf-8;'
        });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setShowExportModal(false);
    };
    // Função para registrar log de ações
    const logAction = (acao, entidade, entidadeId, detalhes)=>{
        const newLog = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            usuario: 'Admin',
            acao: acao,
            entidade: entidade,
            entidadeId: entidadeId,
            detalhes: detalhes || '',
            ip: '127.0.0.1' // Em um sistema real, seria o IP real
        };
        setSystemLogs((prev)=>[
                newLog,
                ...prev
            ]);
        // Salvar no localStorage
        const savedLogs = JSON.parse(localStorage.getItem('systemLogs') || '[]');
        const updatedLogs = [
            newLog,
            ...savedLogs
        ].slice(0, 1000) // Manter apenas os últimos 1000 logs
        ;
        localStorage.setItem('systemLogs', JSON.stringify(updatedLogs));
    };
    // Carregar logs do localStorage apenas após login
    (0, $kmRPR$react.useEffect)(()=>{
        if (isLoggedIn) {
            const savedLogs = JSON.parse(localStorage.getItem('systemLogs') || '[]');
            setSystemLogs(savedLogs);
        }
    }, [
        isLoggedIn
    ]);
    // Filtros
    const filteredClientes = clientes.filter((cliente)=>cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) || cliente.cpf.includes(searchTerm) || cliente.email.toLowerCase().includes(searchTerm.toLowerCase()));
    const filteredProcessos = processos.filter((processo)=>{
        const cliente = clientes.find((c)=>c.id === processo.clienteId);
        const matchesSearch = (processo.numeroProcesso || '').includes(searchTerm) || (processo.tipoAcao || '').toLowerCase().includes(searchTerm.toLowerCase()) || cliente && cliente.nome.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'todos' ? true : statusFilter === 'ativo' ? processo.status === 'Ativo' : processo.status !== 'Ativo';
        return matchesSearch && matchesStatus;
    });
    // Componente de Jornada do Herói
    const JornadaHeroiComponent = ({ jornada: jornada })=>{
        return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
            className: "bg-white rounded-xl shadow-lg p-6 mb-6",
            children: [
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("h3", {
                            className: "text-lg font-semibold text-neutral-800 flex items-center",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                    className: "mr-2",
                                    children: "\u2696\uFE0F"
                                }),
                                "Jornada do Processo - Tabuleiro"
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "text-sm text-neutral-600",
                            children: [
                                "Progresso: ",
                                Math.round(jornada.progresso),
                                "%"
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "w-full bg-gray-200 rounded-full h-3 mb-6",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "bg-gradient-to-r from-primary-500 to-rose-500 h-3 rounded-full transition-all duration-500",
                        style: {
                            width: `${jornada.progresso}%`
                        }
                    })
                }),
                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
                    children: jornada.etapas.map((etapa)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: `relative p-4 rounded-lg border-2 transition-all duration-300 ${etapa.concluida ? 'bg-green-50 border-green-200 shadow-sm' : etapa.ativa ? 'bg-blue-50 border-blue-300 shadow-md ring-2 ring-blue-200' : 'bg-gray-50 border-gray-200'}`,
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "flex items-center justify-between mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                            className: "text-2xl",
                                            children: etapa.icone
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex items-center",
                                            children: [
                                                etapa.concluida && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-green-500 text-sm",
                                                    children: "\u2705"
                                                }),
                                                activeTab === 'email-campaigns' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "space-y-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "flex items-center justify-between",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                                    className: "text-2xl font-bold text-neutral-800",
                                                                    children: "Campanhas de E-mail"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                    onClick: ()=>setShowEmailCampaignForm(true),
                                                                    className: "px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                                                    children: "+ Nova Campanha"
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        className: "flex items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                className: "p-3 bg-blue-100 rounded-lg",
                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "text-2xl",
                                                                                    children: "\uD83D\uDCE7"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "ml-4",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-sm font-medium text-blue-600",
                                                                                        children: "Total Enviadas"
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-2xl font-bold text-blue-900",
                                                                                        children: emailCampaigns.filter((c)=>c.status === 'enviada').length
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        className: "flex items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                className: "p-3 bg-yellow-100 rounded-lg",
                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "text-2xl",
                                                                                    children: "\uD83D\uDCDD"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "ml-4",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-sm font-medium text-yellow-600",
                                                                                        children: "Rascunhos"
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-2xl font-bold text-yellow-900",
                                                                                        children: emailCampaigns.filter((c)=>c.status === 'rascunho').length
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        className: "flex items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                className: "p-3 bg-green-100 rounded-lg",
                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "text-2xl",
                                                                                    children: "\u23F0"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "ml-4",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-sm font-medium text-green-600",
                                                                                        children: "Agendadas"
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-2xl font-bold text-green-900",
                                                                                        children: emailCampaigns.filter((c)=>c.status === 'agendada').length
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "bg-white rounded-xl shadow-lg overflow-hidden",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "p-6 border-b border-neutral-200",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                                        className: "text-lg font-semibold text-neutral-800",
                                                                        children: "Lista de Campanhas"
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "overflow-x-auto",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("table", {
                                                                        className: "min-w-full divide-y divide-neutral-200",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("thead", {
                                                                                className: "bg-neutral-50",
                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("tr", {
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                                            className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                                            children: "Nome"
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                                            className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                                            children: "Assunto"
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                                            className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                                            children: "Status"
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                                            className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                                            children: "Data"
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                                            className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                                            children: "A\xe7\xf5es"
                                                                                        })
                                                                                    ]
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("tbody", {
                                                                                className: "bg-white divide-y divide-neutral-200",
                                                                                children: emailCampaigns.map((campaign)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("tr", {
                                                                                        className: "hover:bg-neutral-50",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                                                className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                                                children: campaign.nome
                                                                                            }),
                                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                                                className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                                                children: campaign.assunto
                                                                                            }),
                                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                                                className: "px-6 py-4 whitespace-nowrap",
                                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                                    className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${campaign.status === 'enviada' ? 'bg-green-100 text-green-800' : campaign.status === 'agendada' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`,
                                                                                                    children: campaign.status
                                                                                                })
                                                                                            }),
                                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                                                className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                                                children: new Date(campaign.dataCriacao).toLocaleDateString('pt-BR')
                                                                                            }),
                                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("td", {
                                                                                                className: "px-6 py-4 whitespace-nowrap text-sm font-medium",
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                                                        className: "text-blue-600 hover:text-blue-900 mr-3",
                                                                                                        children: "Editar"
                                                                                                    }),
                                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                                                        className: "text-red-600 hover:text-red-900",
                                                                                                        children: "Excluir"
                                                                                                    })
                                                                                                ]
                                                                                            })
                                                                                        ]
                                                                                    }, campaign.id))
                                                                            })
                                                                        ]
                                                                    })
                                                                }),
                                                                emailCampaigns.length === 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "text-center py-8",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                        className: "text-neutral-600",
                                                                        children: "Nenhuma campanha criada ainda."
                                                                    })
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                activeTab === 'social-media' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "space-y-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "flex items-center justify-between",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                                className: "text-2xl font-bold text-neutral-800",
                                                                children: "Configura\xe7\xe3o de Redes Sociais"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $b73645f131a4697e$export$2e2bcd8739ae039), {})
                                                    ]
                                                }),
                                                activeTab === 'content-management' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                    className: "space-y-6",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $a07b62123d3974fc$export$2e2bcd8739ae039), {})
                                                }),
                                                activeTab === 'diario-bordo' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "space-y-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "flex items-center justify-between",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                                    className: "text-2xl font-bold text-neutral-800",
                                                                    children: "Di\xe1rio de Bordo"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                    onClick: ()=>setShowDiarioBordoForm(true),
                                                                    className: "px-4 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                                                    children: "+ Nova Entrada"
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "grid grid-cols-1 md:grid-cols-4 gap-6",
                                                            children: [
                                                                'reuniao',
                                                                'audiencia',
                                                                'documento',
                                                                'ligacao'
                                                            ].map((categoria)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        className: "flex items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                className: "p-3 bg-purple-100 rounded-lg",
                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "text-2xl",
                                                                                    children: categoria === 'reuniao' ? "\uD83E\uDD1D" : categoria === 'audiencia' ? "\uD83C\uDFDB\uFE0F" : categoria === 'documento' ? "\uD83D\uDCC4" : "\uD83D\uDCDE"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "ml-4",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-sm font-medium text-purple-600 capitalize",
                                                                                        children: categoria
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-2xl font-bold text-purple-900",
                                                                                        children: diarioBordo.filter((d)=>d.categoria === categoria).length
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                }, categoria))
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "bg-white rounded-xl shadow-lg p-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                                    className: "text-lg font-semibold text-neutral-800 mb-4",
                                                                    children: "Entradas Recentes"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "space-y-4",
                                                                    children: diarioBordo.slice(-10).reverse().map((entrada)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                            className: "border border-neutral-200 rounded-lg p-4",
                                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "flex items-start justify-between",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                        className: "flex-1",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                                className: "flex items-center mb-2",
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                                        className: `px-2 py-1 rounded text-xs font-medium mr-2 ${entrada.categoria === 'reuniao' ? 'bg-blue-100 text-blue-800' : entrada.categoria === 'audiencia' ? 'bg-purple-100 text-purple-800' : entrada.categoria === 'documento' ? 'bg-green-100 text-green-800' : entrada.categoria === 'ligacao' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`,
                                                                                                        children: entrada.categoria
                                                                                                    }),
                                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                                        className: `px-2 py-1 rounded text-xs font-medium ${entrada.prioridade === 'alta' ? 'bg-red-100 text-red-800' : entrada.prioridade === 'media' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`,
                                                                                                        children: entrada.prioridade
                                                                                                    })
                                                                                                ]
                                                                                            }),
                                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                                                                className: "font-medium text-neutral-800 mb-1",
                                                                                                children: entrada.titulo
                                                                                            }),
                                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                                className: "text-sm text-neutral-600 mb-2",
                                                                                                children: entrada.descricao
                                                                                            }),
                                                                                            entrada.tags.length > 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                                className: "flex flex-wrap gap-1",
                                                                                                children: entrada.tags.map((tag, index)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                                                        className: "px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded",
                                                                                                        children: [
                                                                                                            "#",
                                                                                                            tag
                                                                                                        ]
                                                                                                    }, index))
                                                                                            })
                                                                                        ]
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                        className: "text-right",
                                                                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                            className: "text-sm text-neutral-500",
                                                                                            children: new Date(entrada.data).toLocaleDateString('pt-BR')
                                                                                        })
                                                                                    })
                                                                                ]
                                                                            })
                                                                        }, entrada.id))
                                                                }),
                                                                diarioBordo.length === 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "text-center py-8",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                        className: "text-neutral-600",
                                                                        children: "Nenhuma entrada no di\xe1rio ainda."
                                                                    })
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                activeTab === 'analytics' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "space-y-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "flex items-center justify-between",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                                className: "text-2xl font-bold text-neutral-800",
                                                                children: "Analytics e Relat\xf3rios"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        className: "flex items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                className: "p-3 bg-blue-100 rounded-lg",
                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "text-2xl",
                                                                                    children: "\uD83D\uDC65"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "ml-4",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-sm font-medium text-blue-600",
                                                                                        children: "Acessos Hoje"
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-2xl font-bold text-blue-900",
                                                                                        children: analyticsData.acessosHoje
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        className: "flex items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                className: "p-3 bg-green-100 rounded-lg",
                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "text-2xl",
                                                                                    children: "\uD83D\uDCCA"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "ml-4",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-sm font-medium text-green-600",
                                                                                        children: "Acessos Semana"
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-2xl font-bold text-green-900",
                                                                                        children: analyticsData.acessosSemana
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        className: "flex items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                className: "p-3 bg-purple-100 rounded-lg",
                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "text-2xl",
                                                                                    children: "\uD83D\uDCC8"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "ml-4",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-sm font-medium text-purple-600",
                                                                                        children: "Acessos M\xeas"
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-2xl font-bold text-purple-900",
                                                                                        children: analyticsData.acessosMes
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        className: "flex items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                className: "p-3 bg-orange-100 rounded-lg",
                                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                    className: "text-2xl",
                                                                                    children: "\u26A1"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                className: "ml-4",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-sm font-medium text-orange-600",
                                                                                        children: "Clientes Ativos"
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                        className: "text-2xl font-bold text-orange-900",
                                                                                        children: analyticsData.clientesAtivos
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                                            className: "text-lg font-semibold text-neutral-800 mb-4",
                                                                            children: "Top Clientes por Acesso"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                            className: "space-y-3",
                                                                            children: analyticsData.topClientes.map((cliente, index)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                    className: "flex items-center justify-between p-3 bg-neutral-50 rounded-lg",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                            className: "flex items-center",
                                                                                            children: [
                                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                                    className: "w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3",
                                                                                                    children: index + 1
                                                                                                }),
                                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                                    className: "font-medium text-neutral-800",
                                                                                                    children: cliente.nome
                                                                                                })
                                                                                            ]
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                                            className: "text-sm text-neutral-600",
                                                                                            children: [
                                                                                                cliente.acessos,
                                                                                                " acessos"
                                                                                            ]
                                                                                        })
                                                                                    ]
                                                                                }, index))
                                                                        }),
                                                                        analyticsData.topClientes.length === 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                            className: "text-center py-8",
                                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                className: "text-neutral-600",
                                                                                children: "Nenhum dado de acesso dispon\xedvel."
                                                                            })
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "bg-white rounded-xl shadow-lg p-6",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                                            className: "text-lg font-semibold text-neutral-800 mb-4",
                                                                            children: "Resumo do Sistema"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                            className: "space-y-4",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                    className: "flex justify-between items-center p-3 bg-blue-50 rounded-lg",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-blue-800 font-medium",
                                                                                            children: "Total de Clientes"
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-blue-900 font-bold",
                                                                                            children: stats.totalClientes
                                                                                        })
                                                                                    ]
                                                                                }),
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                    className: "flex justify-between items-center p-3 bg-green-50 rounded-lg",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-green-800 font-medium",
                                                                                            children: "Processos Ativos"
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-green-900 font-bold",
                                                                                            children: stats.processosAtivos
                                                                                        })
                                                                                    ]
                                                                                }),
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                    className: "flex justify-between items-center p-3 bg-purple-50 rounded-lg",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-purple-800 font-medium",
                                                                                            children: "Processos Novos (M\xeas)"
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-purple-900 font-bold",
                                                                                            children: analyticsData.processosNovos
                                                                                        })
                                                                                    ]
                                                                                }),
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                    className: "flex justify-between items-center p-3 bg-yellow-50 rounded-lg",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-yellow-800 font-medium",
                                                                                            children: "Faturamento Mensal"
                                                                                        }),
                                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                            className: "text-yellow-900 font-bold",
                                                                                            children: formatCurrency(analyticsData.faturamentoMes)
                                                                                        })
                                                                                    ]
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                etapa.ativa && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-blue-500 text-sm animate-pulse",
                                                    children: "\uD83D\uDD04"
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "absolute top-2 left-2 w-6 h-6 bg-neutral-600 text-white text-xs rounded-full flex items-center justify-center font-bold",
                                    children: etapa.id
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h6", {
                                    className: `font-semibold text-sm mb-2 ${etapa.concluida ? 'text-green-800' : etapa.ativa ? 'text-blue-800' : 'text-gray-600'}`,
                                    children: etapa.nomeExibicao || etapa.nome
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                    className: `text-xs leading-relaxed ${etapa.concluida ? 'text-green-700' : etapa.ativa ? 'text-blue-700' : 'text-gray-500'}`,
                                    children: etapa.descricao
                                }),
                                (etapa.dataInicio || etapa.dataConclusao) && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "mt-3 pt-2 border-t border-gray-200",
                                    children: [
                                        etapa.dataInicio && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "text-xs text-gray-600",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "font-medium",
                                                    children: "In\xedcio:"
                                                }),
                                                " ",
                                                etapa.dataInicio
                                            ]
                                        }),
                                        etapa.dataConclusao && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "text-xs text-gray-600",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "font-medium",
                                                    children: "Conclus\xe3o:"
                                                }),
                                                " ",
                                                etapa.dataConclusao
                                            ]
                                        })
                                    ]
                                }),
                                etapa.observacoes && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "mt-2 pt-2 border-t border-gray-200",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "text-xs text-gray-600",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                className: "font-medium",
                                                children: "Obs:"
                                            }),
                                            " ",
                                            etapa.observacoes
                                        ]
                                    })
                                })
                            ]
                        }, etapa.id))
                })
            ]
        });
    };
    // Tela de login
    if (!isLoggedIn) return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
        className: "min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50 to-rose-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8",
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
            className: "max-w-md w-full space-y-8",
            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "bg-white rounded-2xl shadow-xl p-8",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "text-center mb-8",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-primary-400 to-rose-400 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg",
                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                    className: "text-white text-2xl",
                                    children: "\u2696\uFE0F"
                                })
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                className: "text-3xl font-bold text-neutral-800",
                                children: "Painel Administrativo"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                className: "text-neutral-600 mt-2",
                                children: "Fa\xe7a login para acessar o sistema"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("form", {
                        onSubmit: handleLogin,
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                        htmlFor: "username",
                                        className: "block text-sm font-medium text-neutral-700 mb-2",
                                        children: "Usu\xe1rio"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                        id: "username",
                                        type: "text",
                                        value: username,
                                        onChange: (e)=>setUsername(e.target.value),
                                        className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200",
                                        required: true
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                        htmlFor: "password",
                                        className: "block text-sm font-medium text-neutral-700 mb-2",
                                        children: "Senha"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                        id: "password",
                                        type: "password",
                                        value: password,
                                        onChange: (e)=>setPassword(e.target.value),
                                        className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200",
                                        required: true
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                type: "submit",
                                className: "w-full bg-gradient-to-r from-primary-500 to-rose-500 text-white py-3 rounded-lg font-medium hover:from-primary-600 hover:to-rose-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                children: "Entrar"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "mt-8 text-center",
                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                            to: "/",
                            className: "text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200",
                            children: "\u2190 Voltar ao site"
                        })
                    })
                ]
            })
        })
    });
    // Interface principal
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
        className: "min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50 to-rose-50",
        children: [
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "bg-white shadow-lg border-b border-neutral-200",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "flex items-center justify-between h-16",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center space-x-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>setSidebarOpen(!sidebarOpen),
                                        className: "p-2 rounded-lg text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100 transition-all duration-200",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                            className: "text-xl",
                                            children: "\u2630"
                                        })
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center space-x-3",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "w-8 h-8 bg-gradient-to-br from-primary-400 to-rose-400 rounded-lg flex items-center justify-center",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-white text-sm",
                                                    children: "\u2696\uFE0F"
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h1", {
                                                        className: "text-xl font-bold text-neutral-800",
                                                        children: "Sistema de Gest\xe3o Jur\xeddica"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-sm text-neutral-600",
                                                        children: "Painel Administrativo"
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center space-x-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Link), {
                                        to: "/area-cliente",
                                        className: "px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                        children: "\xc1rea do Cliente"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>setIsLoggedIn(false),
                                        className: "px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                        children: "Sair"
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "flex",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: `${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg transition-all duration-300 min-h-screen`,
                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "p-4",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("nav", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('dashboard'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'dashboard' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDCCA"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Dashboard"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('clientes'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'clientes' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDC65"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Clientes"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('processos'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'processos' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDCCB"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Processos"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('atualizacoes'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'atualizacoes' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDD04"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Atualiza\xe7\xf5es"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('audiencias'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'audiencias' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83C\uDFDB\uFE0F"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Audi\xeancias"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('financeiro'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'financeiro' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDCB0"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Financeiro"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('email-campaigns'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'email-campaigns' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDCE7"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Campanhas Email"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('diario-bordo'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'diario-bordo' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDCD6"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Di\xe1rio de Bordo"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('analytics'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'analytics' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDCCA"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Analytics"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('social-media'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'social-media' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDCF1"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Redes Sociais"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                            onClick: ()=>setActiveTab('content-management'),
                                            className: `w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${activeTab === 'content-management' ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white' : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'}`,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "text-lg",
                                                    children: "\uD83D\uDCDD"
                                                }),
                                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                    className: "ml-3 font-medium",
                                                    children: "Gerenciar Conte\xfados"
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                sidebarOpen && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "mt-8",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                            className: "text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-3",
                                            children: "A\xe7\xf5es R\xe1pidas"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "space-y-2",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                    onClick: initNewCliente,
                                                    className: "w-full flex items-center px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-200",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: "text-lg",
                                                            children: "\uD83D\uDC64"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: "ml-3 text-sm font-medium",
                                                            children: "Cadastrar Novo Cliente"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                    onClick: initNewProcesso,
                                                    className: "w-full flex items-center px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-200",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: "text-lg",
                                                            children: "\uD83D\uDCC4"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: "ml-3 text-sm font-medium",
                                                            children: "Cadastrar Novo Processo"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "flex-1 p-6",
                        children: [
                            activeTab === 'dashboard' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                className: "text-2xl font-bold text-neutral-800",
                                                children: "Dashboard"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "text-sm text-neutral-600",
                                                children: [
                                                    "\xdaltima atualiza\xe7\xe3o: ",
                                                    new Date().toLocaleString('pt-BR')
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 cursor-pointer hover:shadow-xl transition-shadow",
                                                onClick: ()=>setActiveTab('clientes'),
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "p-3 bg-blue-100 rounded-lg",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                className: "text-2xl",
                                                                children: "\uD83D\uDC65"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "ml-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-sm font-medium text-blue-600",
                                                                    children: "Total Clientes"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-2xl font-bold text-blue-900",
                                                                    children: stats.totalClientes
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 cursor-pointer hover:shadow-xl transition-shadow",
                                                onClick: ()=>setActiveTab('processos'),
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "p-3 bg-green-100 rounded-lg",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                className: "text-2xl",
                                                                children: "\uD83D\uDCCB"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "ml-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-sm font-medium text-green-600",
                                                                    children: "Total Processos"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-2xl font-bold text-green-900",
                                                                    children: stats.totalProcessos
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500 cursor-pointer hover:shadow-xl transition-shadow",
                                                onClick: ()=>setActiveTab('processos'),
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "p-3 bg-yellow-100 rounded-lg",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                className: "text-2xl",
                                                                children: "\u26A1"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "ml-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-sm font-medium text-yellow-600",
                                                                    children: "Processos Ativos"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-2xl font-bold text-yellow-900",
                                                                    children: stats.processosAtivos
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500 cursor-pointer hover:shadow-xl transition-shadow",
                                                onClick: ()=>setActiveTab('financeiro'),
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "p-3 bg-purple-100 rounded-lg",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                className: "text-2xl",
                                                                children: "\uD83D\uDCB0"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "ml-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-sm font-medium text-purple-600",
                                                                    children: "Faturamento Mensal"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-2xl font-bold text-purple-900",
                                                                    children: formatCurrency(stats.faturamentoMensal)
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "bg-white rounded-xl shadow-lg p-6",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                className: "text-lg font-semibold text-neutral-800 mb-4",
                                                children: "Processos por Fase"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                                                children: etapasJornadaPadrao.map((etapa)=>{
                                                    const count = processos.filter((p)=>p.faseProcessual === etapa.nome).length;
                                                    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                        className: "text-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer",
                                                        onClick: ()=>{
                                                            setActiveTab('processos');
                                                            setSearchTerm(etapa.nome);
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                className: "text-2xl mb-2",
                                                                children: etapa.icone
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                className: "text-lg font-bold text-neutral-800",
                                                                children: count
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                className: "text-sm text-neutral-600",
                                                                children: etapa.nome
                                                            })
                                                        ]
                                                    }, etapa.id);
                                                })
                                            })
                                        ]
                                    }),
                                    stats.clientesSemProcesso > 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: "bg-yellow-50 border border-yellow-200 rounded-xl p-6",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                            className: "flex items-center",
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                    className: "p-3 bg-yellow-100 rounded-lg",
                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-2xl",
                                                        children: "\u26A0\uFE0F"
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "ml-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                            className: "text-lg font-semibold text-yellow-800",
                                                            children: "Aten\xe7\xe3o"
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                            className: "text-yellow-700",
                                                            children: [
                                                                stats.clientesSemProcesso,
                                                                " cliente(s) cadastrado(s) sem processo ativo"
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    })
                                ]
                            }),
                            activeTab === 'clientes' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                className: "text-2xl font-bold text-neutral-800",
                                                children: "Gest\xe3o de Clientes"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                onClick: initNewCliente,
                                                className: "px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                                children: "+ Novo Cliente"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: "bg-white rounded-xl shadow-lg p-4",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                            type: "text",
                                            placeholder: "Buscar por nome, CPF ou email...",
                                            value: searchTerm,
                                            onChange: (e)=>setSearchTerm(e.target.value),
                                            className: "w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                        })
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "bg-white rounded-xl shadow-lg overflow-hidden",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "overflow-x-auto",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("table", {
                                                    className: "min-w-full divide-y divide-neutral-200",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("thead", {
                                                            className: "bg-neutral-50",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("tr", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "Cliente"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "CPF"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "Contato"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "Status"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "Acessos"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "A\xe7\xf5es"
                                                                    })
                                                                ]
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("tbody", {
                                                            className: "bg-white divide-y divide-neutral-200",
                                                            children: filteredClientes.map((cliente)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("tr", {
                                                                    className: "hover:bg-neutral-50 cursor-pointer",
                                                                    onClick: ()=>handleViewCliente(cliente),
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap",
                                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                        className: "text-sm font-medium text-neutral-900",
                                                                                        children: cliente.nome
                                                                                    }),
                                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                                        className: "text-sm text-neutral-500",
                                                                                        children: cliente.email
                                                                                    })
                                                                                ]
                                                                            })
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                            children: cliente.cpf
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                            children: cliente.telefone
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap",
                                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${cliente.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`,
                                                                                children: cliente.status
                                                                            })
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                            children: cliente.acessos?.length || 0
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2",
                                                                            onClick: (e)=>e.stopPropagation(),
                                                                            children: [
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                                    onClick: ()=>handleEditCliente(cliente),
                                                                                    className: "text-blue-600 hover:text-blue-900",
                                                                                    children: "Editar"
                                                                                }),
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                                    onClick: ()=>handleDeleteCliente(cliente.id),
                                                                                    className: "text-red-600 hover:text-red-900",
                                                                                    children: "Excluir"
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                }, cliente.id))
                                                        })
                                                    ]
                                                })
                                            }),
                                            filteredClientes.length === 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "text-center py-8",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                    className: "text-neutral-600",
                                                    children: "Nenhum cliente encontrado."
                                                })
                                            })
                                        ]
                                    })
                                ]
                            }),
                            activeTab === 'processos' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                className: "text-2xl font-bold text-neutral-800",
                                                children: "Gest\xe3o de Processos"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                onClick: initNewProcesso,
                                                className: "px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                                children: "+ Novo Processo"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "bg-white rounded-xl shadow-lg p-4 space-y-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                placeholder: "Buscar por n\xfamero do processo, tipo de a\xe7\xe3o ou cliente...",
                                                value: searchTerm,
                                                onChange: (e)=>setSearchTerm(e.target.value),
                                                className: "w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "flex flex-wrap gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-sm font-medium text-neutral-700 self-center",
                                                        children: "Filtrar por status:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                        onClick: ()=>setStatusFilter('todos'),
                                                        className: `px-3 py-1 rounded-full text-sm font-medium transition-colors ${statusFilter === 'todos' ? 'bg-blue-500 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`,
                                                        children: [
                                                            "Todos (",
                                                            processos.length,
                                                            ")"
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                        onClick: ()=>setStatusFilter('ativo'),
                                                        className: `px-3 py-1 rounded-full text-sm font-medium transition-colors ${statusFilter === 'ativo' ? 'bg-green-500 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`,
                                                        children: [
                                                            "Ativos (",
                                                            processos.filter((p)=>p.status === 'Ativo').length,
                                                            ")"
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                                        onClick: ()=>setStatusFilter('inativo'),
                                                        className: `px-3 py-1 rounded-full text-sm font-medium transition-colors ${statusFilter === 'inativo' ? 'bg-red-500 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`,
                                                        children: [
                                                            "Inativos (",
                                                            processos.filter((p)=>p.status !== 'Ativo').length,
                                                            ")"
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "space-y-4",
                                        children: [
                                            filteredProcessos.map((processo)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "bg-white rounded-xl shadow-lg p-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "flex items-center justify-between mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "cursor-pointer",
                                                                    onClick: ()=>handleViewProcesso(processo),
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                                            className: "text-lg font-semibold text-neutral-800",
                                                                            children: processo.numeroProcesso
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                                            className: "text-neutral-600",
                                                                            children: [
                                                                                getClienteNome(processo.clienteId),
                                                                                " - ",
                                                                                processo.tipoAcao
                                                                            ]
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "flex items-center space-x-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: `px-3 py-1 rounded-full text-sm font-medium ${processo.status === 'Ativo' ? 'bg-green-100 text-green-800' : processo.status === 'Suspenso' ? 'bg-yellow-100 text-yellow-800' : processo.status === 'Finalizado' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`,
                                                                            children: processo.status
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                            onClick: (e)=>{
                                                                                e.stopPropagation();
                                                                                handleEditProcesso(processo);
                                                                            },
                                                                            className: "text-blue-600 hover:text-blue-900 font-medium",
                                                                            children: "Editar"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                            onClick: (e)=>{
                                                                                e.stopPropagation();
                                                                                handleDeleteProcesso(processo.id);
                                                                            },
                                                                            className: "text-red-600 hover:text-red-900 font-medium",
                                                                            children: "Excluir"
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "bg-gray-50 p-2 rounded",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "font-medium text-neutral-700 block",
                                                                            children: "Tribunal:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-neutral-600 text-xs",
                                                                            children: processo.tribunal
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "bg-gray-50 p-2 rounded",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "font-medium text-neutral-700 block",
                                                                            children: "Vara:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-neutral-600 text-xs",
                                                                            children: processo.vara
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "bg-gray-50 p-2 rounded",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "font-medium text-neutral-700 block",
                                                                            children: "Valor:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-neutral-600 text-xs",
                                                                            children: processo.valorCausa
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "bg-gray-50 p-2 rounded",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "font-medium text-neutral-700 block",
                                                                            children: "Fase:"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-neutral-600 text-xs font-medium",
                                                                            children: processo.faseProcessual
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        processo.jornada && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "bg-gray-50 rounded-lg p-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "flex items-center justify-between mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "text-sm font-medium text-neutral-700",
                                                                            children: "Progresso do Processo"
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                            className: "text-xs text-neutral-600",
                                                                            children: [
                                                                                Math.round(processo.jornada.progresso),
                                                                                "%"
                                                                            ]
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "w-full bg-gray-200 rounded-full h-2 mb-2",
                                                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                        className: "bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500",
                                                                        style: {
                                                                            width: `${processo.jornada.progresso}%`
                                                                        }
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "flex flex-wrap gap-1",
                                                                    children: processo.jornada.etapas.slice(0, 6).map((etapa)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                            className: `px-2 py-1 rounded text-xs ${etapa.concluida ? 'bg-green-100 text-green-800' : etapa.ativa ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'}`,
                                                                            children: [
                                                                                etapa.icone,
                                                                                " ",
                                                                                etapa.nome
                                                                            ]
                                                                        }, etapa.id))
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }, processo.id)),
                                            filteredProcessos.length === 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-white rounded-xl shadow-lg p-8 text-center",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                    className: "text-neutral-600",
                                                    children: "Nenhum processo encontrado."
                                                })
                                            })
                                        ]
                                    })
                                ]
                            }),
                            activeTab === 'atualizacoes' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                className: "text-2xl font-bold text-neutral-800",
                                                children: "Atualiza\xe7\xf5es de Processos"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "flex gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                        onClick: ()=>setShowBatchUpdateForm(true),
                                                        className: "px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                                        children: "\uD83D\uDCCB Atualiza\xe7\xe3o em Lote"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                        onClick: initNewAtualizacao,
                                                        className: "px-4 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                                        children: "+ Nova Atualiza\xe7\xe3o"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "bg-white rounded-xl shadow-lg p-6",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                className: "text-lg font-semibold text-neutral-800 mb-4",
                                                children: "Hist\xf3rico de Atualiza\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "space-y-4",
                                                children: processos.flatMap((processo)=>(processo.atualizacoes || []).map((atualizacao)=>({
                                                            ...atualizacao,
                                                            processo: processo.numeroProcesso,
                                                            cliente: getClienteNome(processo.clienteId)
                                                        }))).sort((a, b)=>new Date(b.data).getTime() - new Date(a.data).getTime()).slice(0, 20).map((atualizacao, index)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "border-l-4 border-primary-500 pl-4 py-2",
                                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "flex items-center justify-between",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "font-medium text-neutral-800",
                                                                            children: atualizacao.descricao
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                                            className: "text-sm text-neutral-600",
                                                                            children: [
                                                                                atualizacao.processo,
                                                                                " - ",
                                                                                atualizacao.cliente
                                                                            ]
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "text-right",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "text-sm text-neutral-500",
                                                                            children: new Date(atualizacao.data).toLocaleString('pt-BR')
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "text-xs text-neutral-400",
                                                                            children: atualizacao.usuario
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        })
                                                    }, index))
                                            }),
                                            processos.every((p)=>!p.atualizacoes || p.atualizacoes.length === 0) && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "text-center py-8",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                    className: "text-neutral-600",
                                                    children: "Nenhuma atualiza\xe7\xe3o encontrada."
                                                })
                                            })
                                        ]
                                    })
                                ]
                            }),
                            activeTab === 'audiencias' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                className: "text-2xl font-bold text-neutral-800",
                                                children: "Gest\xe3o de Audi\xeancias"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                onClick: initNewAudiencia,
                                                className: "px-4 py-2 bg-indigo-500 text-white rounded-lg font-medium hover:bg-indigo-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                                children: "+ Nova Audi\xeancia"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "bg-white rounded-xl shadow-lg p-6",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                className: "text-lg font-semibold text-neutral-800 mb-4",
                                                children: "Pr\xf3ximas Audi\xeancias"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "space-y-4",
                                                children: processos.flatMap((processo)=>(processo.audiencias || []).map((audiencia)=>({
                                                            ...audiencia,
                                                            processo: processo.numeroProcesso,
                                                            cliente: getClienteNome(processo.clienteId)
                                                        }))).sort((a, b)=>new Date(a.data).getTime() - new Date(b.data).getTime()).map((audiencia, index)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                        className: "border border-neutral-200 rounded-lg p-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                className: "flex items-center justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("h4", {
                                                                                className: "font-medium text-neutral-800",
                                                                                children: [
                                                                                    audiencia.tipo,
                                                                                    " - ",
                                                                                    audiencia.processo
                                                                                ]
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                                className: "text-sm text-neutral-600",
                                                                                children: audiencia.cliente
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                                                className: "text-sm text-neutral-500",
                                                                                children: [
                                                                                    "\uD83D\uDCC5 ",
                                                                                    new Date(audiencia.data).toLocaleDateString('pt-BR'),
                                                                                    " \xe0s ",
                                                                                    audiencia.hora
                                                                                ]
                                                                            }),
                                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("p", {
                                                                                className: "text-sm text-neutral-500",
                                                                                children: [
                                                                                    "\uD83D\uDCCD ",
                                                                                    audiencia.local
                                                                                ]
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                        className: "text-right",
                                                                        children: audiencia.resultado && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: "inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800",
                                                                            children: audiencia.resultado
                                                                        })
                                                                    })
                                                                ]
                                                            }),
                                                            audiencia.observacoes && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                className: "mt-2",
                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-sm text-neutral-600",
                                                                    children: audiencia.observacoes
                                                                })
                                                            })
                                                        ]
                                                    }, index))
                                            }),
                                            processos.every((p)=>!p.audiencias || p.audiencias.length === 0) && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "text-center py-8",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                    className: "text-neutral-600",
                                                    children: "Nenhuma audi\xeancia encontrada."
                                                })
                                            })
                                        ]
                                    })
                                ]
                            }),
                            activeTab === 'financeiro' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                                className: "text-2xl font-bold text-neutral-800",
                                                children: "M\xf3dulo Financeiro"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                onClick: initNewHonorario,
                                                className: "px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition-all duration-200 shadow-lg hover:shadow-xl",
                                                children: "+ Novo Honor\xe1rio"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-emerald-500",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "p-3 bg-emerald-100 rounded-lg",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                className: "text-2xl",
                                                                children: "\uD83D\uDCB0"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "ml-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-sm font-medium text-emerald-600",
                                                                    children: "Faturamento Total"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-2xl font-bold text-emerald-900",
                                                                    children: formatCurrency(stats.faturamentoMensal)
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "p-3 bg-red-100 rounded-lg",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                className: "text-2xl",
                                                                children: "\u26A0\uFE0F"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "ml-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-sm font-medium text-red-600",
                                                                    children: "Inadimpl\xeancia"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-2xl font-bold text-red-900",
                                                                    children: formatCurrency(stats.inadimplencia)
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "p-3 bg-blue-100 rounded-lg",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                className: "text-2xl",
                                                                children: "\uD83D\uDCCA"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "ml-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-sm font-medium text-blue-600",
                                                                    children: "Honor\xe1rios Pendentes"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-2xl font-bold text-blue-900",
                                                                    children: honorarios.filter((h)=>h.status === 'Pendente').length
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                    className: "flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                            className: "p-3 bg-purple-100 rounded-lg",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                className: "text-2xl",
                                                                children: "\u2705"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "ml-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-sm font-medium text-purple-600",
                                                                    children: "Honor\xe1rios Pagos"
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                    className: "text-2xl font-bold text-purple-900",
                                                                    children: honorarios.filter((h)=>h.status === 'Pago').length
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "bg-white rounded-xl shadow-lg overflow-hidden",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "p-6 border-b border-neutral-200",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                    className: "text-lg font-semibold text-neutral-800",
                                                    children: "Gest\xe3o de Honor\xe1rios"
                                                })
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "overflow-x-auto",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("table", {
                                                    className: "min-w-full divide-y divide-neutral-200",
                                                    children: [
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("thead", {
                                                            className: "bg-neutral-50",
                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("tr", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "Cliente"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "Tipo"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "Valor"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "Status"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "Data"
                                                                    }),
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("th", {
                                                                        className: "px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider",
                                                                        children: "A\xe7\xf5es"
                                                                    })
                                                                ]
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("tbody", {
                                                            className: "bg-white divide-y divide-neutral-200",
                                                            children: honorarios.map((honorario)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("tr", {
                                                                    className: "hover:bg-neutral-50",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                            children: getClienteNome(honorario.clienteId)
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                            children: honorario.tipo
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                            children: formatCurrency(honorario.valorTotal)
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap",
                                                                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${honorario.status === 'Pago' ? 'bg-green-100 text-green-800' : honorario.status === 'Pendente' ? 'bg-yellow-100 text-yellow-800' : honorario.status === 'Atrasado' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`,
                                                                                children: honorario.status
                                                                            })
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap text-sm text-neutral-900",
                                                                            children: new Date(honorario.dataContratacao).toLocaleDateString('pt-BR')
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("td", {
                                                                            className: "px-6 py-4 whitespace-nowrap text-sm font-medium",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                                    className: "text-blue-600 hover:text-blue-900 mr-3",
                                                                                    children: "Editar"
                                                                                }),
                                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                                    className: "text-red-600 hover:text-red-900",
                                                                                    children: "Excluir"
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                }, honorario.id))
                                                        })
                                                    ]
                                                })
                                            }),
                                            honorarios.length === 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "text-center py-8",
                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                    className: "text-neutral-600",
                                                    children: "Nenhum honor\xe1rio cadastrado."
                                                })
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            showClienteForm && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center justify-between mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                        className: "text-2xl font-bold text-neutral-800",
                                        children: editingCliente.id ? 'Editar Cliente' : 'Novo Cliente'
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowClienteForm(false);
                                            setEditingCliente({});
                                        },
                                        className: "text-neutral-500 hover:text-neutral-700 text-2xl",
                                        children: "\xd7"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Nome Completo *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingCliente.nome || '',
                                                onChange: (e)=>setEditingCliente({
                                                        ...editingCliente,
                                                        nome: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                maxLength: 100,
                                                required: true
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "CPF *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingCliente.cpf || '',
                                                onChange: (e)=>setEditingCliente({
                                                        ...editingCliente,
                                                        cpf: formatCPF(e.target.value)
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                maxLength: 14,
                                                required: true
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Telefone"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingCliente.telefone || '',
                                                onChange: (e)=>setEditingCliente({
                                                        ...editingCliente,
                                                        telefone: formatPhone(e.target.value)
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                maxLength: 15
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Sexo *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingCliente.sexo || '',
                                                onChange: (e)=>setEditingCliente({
                                                        ...editingCliente,
                                                        sexo: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                required: true,
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "",
                                                        children: "Selecione o sexo"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "M",
                                                        children: "Masculino"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "F",
                                                        children: "Feminino"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Email"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "email",
                                                value: editingCliente.email || '',
                                                onChange: (e)=>setEditingCliente({
                                                        ...editingCliente,
                                                        email: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                maxLength: 100
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Endere\xe7o"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingCliente.endereco || '',
                                                onChange: (e)=>setEditingCliente({
                                                        ...editingCliente,
                                                        endereco: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                maxLength: 200
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Status"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingCliente.status || 'ativo',
                                                onChange: (e)=>setEditingCliente({
                                                        ...editingCliente,
                                                        status: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "ativo",
                                                        children: "Ativo"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "inativo",
                                                        children: "Inativo"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Observa\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("textarea", {
                                                value: editingCliente.observacoes || '',
                                                onChange: (e)=>setEditingCliente({
                                                        ...editingCliente,
                                                        observacoes: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                rows: 3,
                                                maxLength: 500
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-end space-x-4 mt-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowClienteForm(false);
                                            setEditingCliente({});
                                        },
                                        className: "px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors",
                                        children: "Cancelar"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: handleSaveCliente,
                                        className: "px-6 py-3 bg-gradient-to-r from-primary-500 to-rose-500 text-white rounded-lg font-medium hover:from-primary-600 hover:to-rose-600 transition-all duration-200 shadow-lg",
                                        children: editingCliente.id ? 'Atualizar' : 'Salvar'
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            showProcessoForm && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center justify-between mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                        className: "text-2xl font-bold text-neutral-800",
                                        children: editingProcesso.id ? 'Editar Processo' : 'Novo Processo'
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowProcessoForm(false);
                                            setEditingProcesso({});
                                            setSelectedFiles([]);
                                        },
                                        className: "text-neutral-500 hover:text-neutral-700 text-2xl",
                                        children: "\xd7"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "relative",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Cliente *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                        type: "text",
                                                        value: selectedClienteForProcess ? `${selectedClienteForProcess.nome} - ${selectedClienteForProcess.cpf}` : clienteSearchTerm,
                                                        onChange: (e)=>{
                                                            setClienteSearchTerm(e.target.value);
                                                            setShowClienteDropdown(true);
                                                            setSelectedClienteForProcess(null);
                                                            setEditingProcesso({
                                                                ...editingProcesso,
                                                                clienteId: ''
                                                            });
                                                        },
                                                        onFocus: ()=>setShowClienteDropdown(true),
                                                        className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                        placeholder: "Buscar por nome ou CPF...",
                                                        required: true
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "absolute right-3 top-1/2 transform -translate-y-1/2",
                                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                            className: "text-neutral-400",
                                                            children: "\uD83D\uDD0D"
                                                        })
                                                    })
                                                ]
                                            }),
                                            showClienteDropdown && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "absolute z-50 w-full mt-1 bg-white border border-neutral-300 rounded-lg shadow-lg max-h-60 overflow-y-auto",
                                                children: [
                                                    clientes.filter((cliente)=>cliente.nome.toLowerCase().includes(clienteSearchTerm.toLowerCase()) || cliente.cpf.includes(clienteSearchTerm) || cliente.email.toLowerCase().includes(clienteSearchTerm.toLowerCase())).map((cliente)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            onClick: ()=>{
                                                                setSelectedClienteForProcess(cliente);
                                                                setEditingProcesso({
                                                                    ...editingProcesso,
                                                                    clienteId: cliente.id
                                                                });
                                                                setShowClienteDropdown(false);
                                                                setClienteSearchTerm('');
                                                            },
                                                            className: "px-4 py-3 hover:bg-neutral-50 cursor-pointer border-b border-neutral-100 last:border-b-0",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                                    className: "font-medium text-neutral-800",
                                                                    children: cliente.nome
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    className: "text-sm text-neutral-600",
                                                                    children: [
                                                                        cliente.cpf,
                                                                        " \u2022 ",
                                                                        cliente.email
                                                                    ]
                                                                })
                                                            ]
                                                        }, cliente.id)),
                                                    clientes.filter((cliente)=>cliente.nome.toLowerCase().includes(clienteSearchTerm.toLowerCase()) || cliente.cpf.includes(clienteSearchTerm) || cliente.email.toLowerCase().includes(clienteSearchTerm.toLowerCase())).length === 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "px-4 py-3 text-neutral-500 text-center",
                                                        children: "Nenhum cliente encontrado"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "N\xfamero do Processo *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingProcesso.numeroProcesso || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        numeroProcesso: formatProcessNumber(e.target.value)
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "0000000-00.0000.0.00.0000",
                                                maxLength: 25,
                                                required: true
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Tipo de A\xe7\xe3o"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingProcesso.tipoAcao || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        tipoAcao: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "Ex: Rescis\xe3o de Contrato, Horas Extras",
                                                maxLength: 100
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Tribunal"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingProcesso.tribunal || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        tribunal: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "",
                                                        children: "Selecione um tribunal"
                                                    }),
                                                    tribunais.map((tribunal)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                            value: tribunal,
                                                            children: tribunal
                                                        }, tribunal))
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Vara"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingProcesso.vara || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        vara: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "Ex: 1\xaa Vara do Trabalho de S\xe3o Paulo",
                                                maxLength: 100
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Data de Distribui\xe7\xe3o"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "date",
                                                value: editingProcesso.dataDistribuicao || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        dataDistribuicao: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Valor da Causa"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingProcesso.valorCausa || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        valorCausa: formatCurrencyInput(e.target.value)
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "R$ 0,00",
                                                maxLength: 20
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Status"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingProcesso.status || 'Ativo',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        status: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Ativo",
                                                        children: "Ativo"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Suspenso",
                                                        children: "Suspenso"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Arquivado",
                                                        children: "Arquivado"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Finalizado",
                                                        children: "Finalizado"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Fase Processual"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingProcesso.faseProcessual || 'Protocolo',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        faseProcessual: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Protocolo",
                                                        children: "Protocolo"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Concilia\xe7\xe3o",
                                                        children: "Concilia\xe7\xe3o"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Instru\xe7\xe3o",
                                                        children: "Instru\xe7\xe3o"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Senten\xe7a",
                                                        children: "Senten\xe7a"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Recurso",
                                                        children: "Recurso"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Finalizado",
                                                        children: "Finalizado"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Parte Contr\xe1ria"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingProcesso.parteContraria || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        parteContraria: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "Nome da empresa/pessoa",
                                                maxLength: 100
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Advogado Contr\xe1rio"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingProcesso.advogadoContrario || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        advogadoContrario: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "Nome do advogado",
                                                maxLength: 100
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Pr\xf3xima Audi\xeancia"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "datetime-local",
                                                value: editingProcesso.proximaAudiencia || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        proximaAudiencia: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Observa\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("textarea", {
                                                value: editingProcesso.observacoes || '',
                                                onChange: (e)=>setEditingProcesso({
                                                        ...editingProcesso,
                                                        observacoes: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                rows: 3,
                                                placeholder: "Observa\xe7\xf5es sobre o processo",
                                                maxLength: 1000
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Documentos"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "file",
                                                multiple: true,
                                                onChange: (e)=>setSelectedFiles(Array.from(e.target.files || [])),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                            }),
                                            selectedFiles.length > 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "mt-2",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-sm text-neutral-600",
                                                        children: "Arquivos selecionados:"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("ul", {
                                                        className: "text-sm text-neutral-700",
                                                        children: selectedFiles.map((file, index)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("li", {
                                                                children: [
                                                                    "\u2022 ",
                                                                    file.name
                                                                ]
                                                            }, index))
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-end space-x-4 mt-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowProcessoForm(false);
                                            setEditingProcesso({});
                                            setSelectedFiles([]);
                                        },
                                        className: "px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors",
                                        children: "Cancelar"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: handleSaveProcesso,
                                        className: "px-6 py-3 bg-gradient-to-r from-primary-500 to-rose-500 text-white rounded-lg font-medium hover:from-primary-600 hover:to-rose-600 transition-all duration-200 shadow-lg",
                                        children: editingProcesso.id ? 'Atualizar' : 'Salvar'
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            showAtualizacaoForm && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center justify-between mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                        className: "text-2xl font-bold text-neutral-800",
                                        children: "Nova Atualiza\xe7\xe3o"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowAtualizacaoForm(false);
                                            setEditingAtualizacao({});
                                            setSelectedProcessoId('');
                                        },
                                        className: "text-neutral-500 hover:text-neutral-700 text-2xl",
                                        children: "\xd7"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Processo *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: selectedProcessoId,
                                                onChange: (e)=>setSelectedProcessoId(e.target.value),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                required: true,
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "",
                                                        children: "Selecione um processo"
                                                    }),
                                                    processos.map((processo)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("option", {
                                                            value: processo.id,
                                                            children: [
                                                                processo.numeroProcesso,
                                                                " - ",
                                                                getClienteNome(processo.clienteId)
                                                            ]
                                                        }, processo.id))
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Tipo de Atualiza\xe7\xe3o"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingAtualizacao.tipo || 'observacao',
                                                onChange: (e)=>setEditingAtualizacao({
                                                        ...editingAtualizacao,
                                                        tipo: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "observacao",
                                                        children: "Observa\xe7\xe3o"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "status",
                                                        children: "Mudan\xe7a de Status"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "fase",
                                                        children: "Mudan\xe7a de Fase"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "documento",
                                                        children: "Novo Documento"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "audiencia",
                                                        children: "Audi\xeancia"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    editingAtualizacao.tipo === 'fase' && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Nova Fase *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingAtualizacao.novaFase || '',
                                                onChange: (e)=>setEditingAtualizacao({
                                                        ...editingAtualizacao,
                                                        novaFase: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                required: true,
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "",
                                                        children: "Selecione a nova fase"
                                                    }),
                                                    etapasJornadaPadrao.map((etapa)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("option", {
                                                            value: etapa.nome,
                                                            children: [
                                                                etapa.icone,
                                                                " ",
                                                                etapa.nomeExibicao
                                                            ]
                                                        }, etapa.id))
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Descri\xe7\xe3o *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("textarea", {
                                                value: editingAtualizacao.descricao || '',
                                                onChange: (e)=>setEditingAtualizacao({
                                                        ...editingAtualizacao,
                                                        descricao: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                rows: 4,
                                                placeholder: "Descreva a atualiza\xe7\xe3o do processo...",
                                                maxLength: 1000,
                                                required: true
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-between items-center mt-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                        onClick: handleNotificarCliente,
                                        className: "px-6 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all duration-200 shadow-lg flex items-center",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                className: "mr-2",
                                                children: "\uD83D\uDCF1"
                                            }),
                                            "Notificar Cliente"
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex space-x-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                onClick: ()=>{
                                                    setShowAtualizacaoForm(false);
                                                    setEditingAtualizacao({});
                                                    setSelectedProcessoId('');
                                                },
                                                className: "px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors",
                                                children: "Cancelar"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                onClick: handleSaveAtualizacao,
                                                className: "px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-indigo-600 transition-all duration-200 shadow-lg",
                                                children: "Salvar Atualiza\xe7\xe3o"
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            showAudienciaForm && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center justify-between mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                        className: "text-2xl font-bold text-neutral-800",
                                        children: "Nova Audi\xeancia"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowAudienciaForm(false);
                                            setEditingAudiencia({});
                                            setSelectedProcessoId('');
                                        },
                                        className: "text-neutral-500 hover:text-neutral-700 text-2xl",
                                        children: "\xd7"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Processo *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: selectedProcessoId,
                                                onChange: (e)=>setSelectedProcessoId(e.target.value),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                required: true,
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "",
                                                        children: "Selecione um processo"
                                                    }),
                                                    processos.map((processo)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("option", {
                                                            value: processo.id,
                                                            children: [
                                                                processo.numeroProcesso,
                                                                " - ",
                                                                getClienteNome(processo.clienteId)
                                                            ]
                                                        }, processo.id))
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Data *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "date",
                                                value: editingAudiencia.data || '',
                                                onChange: (e)=>setEditingAudiencia({
                                                        ...editingAudiencia,
                                                        data: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                required: true
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Hora"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "time",
                                                value: editingAudiencia.hora || '',
                                                onChange: (e)=>setEditingAudiencia({
                                                        ...editingAudiencia,
                                                        hora: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Tipo de Audi\xeancia"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingAudiencia.tipo || "Concilia\xe7\xe3o",
                                                onChange: (e)=>setEditingAudiencia({
                                                        ...editingAudiencia,
                                                        tipo: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Concilia\xe7\xe3o",
                                                        children: "Concilia\xe7\xe3o"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Instru\xe7\xe3o",
                                                        children: "Instru\xe7\xe3o"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Julgamento",
                                                        children: "Julgamento"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Outras",
                                                        children: "Outras"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Local"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingAudiencia.local || '',
                                                onChange: (e)=>setEditingAudiencia({
                                                        ...editingAudiencia,
                                                        local: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "Local da audi\xeancia",
                                                maxLength: 200
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Resultado"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingAudiencia.resultado || '',
                                                onChange: (e)=>setEditingAudiencia({
                                                        ...editingAudiencia,
                                                        resultado: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "Resultado da audi\xeancia",
                                                maxLength: 200
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Proposta (se houver)"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingAudiencia.proposta || '',
                                                onChange: (e)=>setEditingAudiencia({
                                                        ...editingAudiencia,
                                                        proposta: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "Descri\xe7\xe3o da proposta",
                                                maxLength: 500
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Valor da Proposta"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                value: editingAudiencia.valorProposta || '',
                                                onChange: (e)=>setEditingAudiencia({
                                                        ...editingAudiencia,
                                                        valorProposta: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "R$ 0,00",
                                                maxLength: 20
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Observa\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("textarea", {
                                                value: editingAudiencia.observacoes || '',
                                                onChange: (e)=>setEditingAudiencia({
                                                        ...editingAudiencia,
                                                        observacoes: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                rows: 3,
                                                placeholder: "Observa\xe7\xf5es sobre a audi\xeancia",
                                                maxLength: 1000
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-end space-x-4 mt-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowAudienciaForm(false);
                                            setEditingAudiencia({});
                                            setSelectedProcessoId('');
                                        },
                                        className: "px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors",
                                        children: "Cancelar"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: handleSaveAudiencia,
                                        className: "px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg font-medium hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 shadow-lg",
                                        children: "Salvar Audi\xeancia"
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            showHonorarioForm && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center justify-between mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                        className: "text-2xl font-bold text-neutral-800",
                                        children: "Novo Honor\xe1rio"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowHonorarioForm(false);
                                            setEditingHonorario({});
                                        },
                                        className: "text-neutral-500 hover:text-neutral-700 text-2xl",
                                        children: "\xd7"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Cliente *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingHonorario.clienteId || '',
                                                onChange: (e)=>setEditingHonorario({
                                                        ...editingHonorario,
                                                        clienteId: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                required: true,
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "",
                                                        children: "Selecione um cliente"
                                                    }),
                                                    clientes.map((cliente)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("option", {
                                                            value: cliente.id,
                                                            children: [
                                                                cliente.nome,
                                                                " - ",
                                                                cliente.cpf
                                                            ]
                                                        }, cliente.id))
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Processo (Opcional)"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingHonorario.processoId || '',
                                                onChange: (e)=>setEditingHonorario({
                                                        ...editingHonorario,
                                                        processoId: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "",
                                                        children: "Selecione um processo"
                                                    }),
                                                    processos.filter((p)=>p.clienteId === editingHonorario.clienteId).map((processo)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                            value: processo.id,
                                                            children: processo.numeroProcesso
                                                        }, processo.id))
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Tipo de Honor\xe1rio"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingHonorario.tipo || 'Contratado',
                                                onChange: (e)=>setEditingHonorario({
                                                        ...editingHonorario,
                                                        tipo: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Contratado",
                                                        children: "Contratado"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Sucumbencial",
                                                        children: "Sucumbencial"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "\xcaxito",
                                                        children: "\xcaxito"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Pro labore",
                                                        children: "Pro labore"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Valor Total *"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "number",
                                                step: "0.01",
                                                min: "0",
                                                value: editingHonorario.valorTotal || '',
                                                onChange: (e)=>setEditingHonorario({
                                                        ...editingHonorario,
                                                        valorTotal: parseFloat(e.target.value) || 0
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                placeholder: "0.00",
                                                required: true
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Forma de Pagamento"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingHonorario.formaPagamento || 'Boleto',
                                                onChange: (e)=>setEditingHonorario({
                                                        ...editingHonorario,
                                                        formaPagamento: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Boleto",
                                                        children: "Boleto"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Pix",
                                                        children: "Pix"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Cart\xe3o",
                                                        children: "Cart\xe3o"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Transfer\xeancia",
                                                        children: "Transfer\xeancia"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Esp\xe9cie",
                                                        children: "Esp\xe9cie"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Status"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                                value: editingHonorario.status || 'Pendente',
                                                onChange: (e)=>setEditingHonorario({
                                                        ...editingHonorario,
                                                        status: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Pendente",
                                                        children: "Pendente"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Pago",
                                                        children: "Pago"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Atrasado",
                                                        children: "Atrasado"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                        value: "Isento",
                                                        children: "Isento"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Observa\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("textarea", {
                                                value: editingHonorario.observacoes || '',
                                                onChange: (e)=>setEditingHonorario({
                                                        ...editingHonorario,
                                                        observacoes: e.target.value
                                                    }),
                                                className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                                rows: 3,
                                                placeholder: "Observa\xe7\xf5es sobre o honor\xe1rio",
                                                maxLength: 500
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-end space-x-4 mt-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>{
                                            setShowHonorarioForm(false);
                                            setEditingHonorario({});
                                        },
                                        className: "px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors",
                                        children: "Cancelar"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: handleSaveHonorario,
                                        className: "px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-green-600 transition-all duration-200 shadow-lg",
                                        children: "Salvar Honor\xe1rio"
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            showClienteDetails && selectedCliente && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-between items-center mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-bold text-neutral-800",
                                        children: "Detalhes do Cliente"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>setShowClienteDetails(false),
                                        className: "text-neutral-500 hover:text-neutral-700",
                                        children: "\u2715"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Nome"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedCliente.nome
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "CPF"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedCliente.cpf
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Telefone"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedCliente.telefone
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Email"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedCliente.email
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-1",
                                                children: "Endere\xe7o"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                className: "text-neutral-900",
                                                children: selectedCliente.endereco
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Status"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: `px-3 py-1 rounded-full text-sm font-medium ${selectedCliente.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`,
                                                        children: selectedCliente.status === 'ativo' ? 'Ativo' : 'Inativo'
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Data de Cadastro"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: new Date(selectedCliente.dataCadastro).toLocaleDateString('pt-BR')
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    selectedCliente.observacoes && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-1",
                                                children: "Observa\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                className: "text-neutral-900",
                                                children: selectedCliente.observacoes
                                            })
                                        ]
                                    }),
                                    selectedCliente.acessos && selectedCliente.acessos.length > 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "Hist\xf3rico de Acessos"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-neutral-50 rounded-lg p-4 max-h-40 overflow-y-auto",
                                                children: selectedCliente.acessos.map((acesso)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                        className: "flex justify-between items-center py-2 border-b border-neutral-200 last:border-b-0",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                className: "text-sm text-neutral-600",
                                                                children: new Date(acesso.data).toLocaleString('pt-BR')
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                className: "text-sm text-neutral-500",
                                                                children: [
                                                                    acesso.ip,
                                                                    " - ",
                                                                    acesso.dispositivo
                                                                ]
                                                            })
                                                        ]
                                                    }, acesso.id))
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                className: "flex justify-end mt-6",
                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                    onClick: ()=>setShowClienteDetails(false),
                                    className: "px-6 py-3 bg-neutral-500 text-white rounded-lg hover:bg-neutral-600 transition-colors",
                                    children: "Fechar"
                                })
                            })
                        ]
                    })
                })
            }),
            showProcessoDetails && selectedProcesso && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex justify-between items-center mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-bold text-neutral-800",
                                        children: "Detalhes do Processo"
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>setShowProcessoDetails(false),
                                        className: "text-neutral-500 hover:text-neutral-700",
                                        children: "\u2715"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "N\xfamero do Processo"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900 font-mono",
                                                        children: selectedProcesso.numeroProcesso
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Cliente"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: getClienteNome(selectedProcesso.clienteId)
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Tipo de A\xe7\xe3o"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedProcesso.tipoAcao
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Tribunal"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedProcesso.tribunal
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-3 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Vara"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedProcesso.vara
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Status"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: `px-3 py-1 rounded-full text-sm font-medium ${selectedProcesso.status === 'Ativo' ? 'bg-green-100 text-green-800' : selectedProcesso.status === 'Suspenso' ? 'bg-yellow-100 text-yellow-800' : selectedProcesso.status === 'Finalizado' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`,
                                                        children: selectedProcesso.status
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Fase Processual"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium",
                                                        children: selectedProcesso.faseProcessual
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Data de Distribui\xe7\xe3o"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: new Date(selectedProcesso.dataDistribuicao).toLocaleDateString('pt-BR')
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Valor da Causa"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedProcesso.valorCausa
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Parte Contr\xe1ria"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedProcesso.parteContraria
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                        className: "block text-sm font-medium text-neutral-700 mb-1",
                                                        children: "Advogado Contr\xe1rio"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                        className: "text-neutral-900",
                                                        children: selectedProcesso.advogadoContrario
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    selectedProcesso.proximaAudiencia && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-1",
                                                children: "Pr\xf3xima Audi\xeancia"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                className: "text-neutral-900",
                                                children: new Date(selectedProcesso.proximaAudiencia).toLocaleDateString('pt-BR')
                                            })
                                        ]
                                    }),
                                    selectedProcesso.observacoes && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-1",
                                                children: "Observa\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                className: "text-neutral-900",
                                                children: selectedProcesso.observacoes
                                            })
                                        ]
                                    }),
                                    selectedProcesso.atualizacoes && selectedProcesso.atualizacoes.length > 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                                className: "block text-sm font-medium text-neutral-700 mb-2",
                                                children: "\xdaltimas Atualiza\xe7\xf5es"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "bg-neutral-50 rounded-lg p-4 max-h-40 overflow-y-auto",
                                                children: selectedProcesso.atualizacoes.slice(-5).reverse().map((atualizacao)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                        className: "py-2 border-b border-neutral-200 last:border-b-0",
                                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                            className: "flex justify-between items-start",
                                                            children: [
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                            className: `px-2 py-1 rounded text-xs font-medium ${atualizacao.tipo === 'status' ? 'bg-blue-100 text-blue-800' : atualizacao.tipo === 'fase' ? 'bg-purple-100 text-purple-800' : atualizacao.tipo === 'observacao' ? 'bg-gray-100 text-gray-800' : atualizacao.tipo === 'documento' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`,
                                                                            children: atualizacao.tipo
                                                                        }),
                                                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                                            className: "text-sm text-neutral-900 mt-1",
                                                                            children: atualizacao.descricao
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                    className: "text-xs text-neutral-500",
                                                                    children: new Date(atualizacao.data).toLocaleDateString('pt-BR')
                                                                })
                                                            ]
                                                        })
                                                    }, atualizacao.id))
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                className: "flex justify-end mt-6",
                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                    onClick: ()=>setShowProcessoDetails(false),
                                    className: "px-6 py-3 bg-neutral-500 text-white rounded-lg hover:bg-neutral-600 transition-colors",
                                    children: "Fechar"
                                })
                            })
                        ]
                    })
                })
            }),
            showBatchUpdateForm && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                    className: "bg-white rounded-lg p-6 w-full max-w-md mx-4",
                    children: [
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "flex justify-between items-center mb-4",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                    className: "text-lg font-semibold text-neutral-900",
                                    children: "Atualiza\xe7\xe3o em Lote"
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                    onClick: ()=>setShowBatchUpdateForm(false),
                                    className: "text-neutral-400 hover:text-neutral-600",
                                    children: "\u2715"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("form", {
                            onSubmit: handleBatchUpdate,
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                            className: "block text-sm font-medium text-neutral-700 mb-2",
                                            children: "N\xfameros dos Processos *"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("textarea", {
                                            value: batchUpdateData.numeroProcessos,
                                            onChange: (e)=>setBatchUpdateData({
                                                    ...batchUpdateData,
                                                    numeroProcessos: e.target.value
                                                }),
                                            className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                            placeholder: "Digite os n\xfameros dos processos separados por v\xedrgula ou quebra de linha",
                                            rows: 4,
                                            required: true
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-xs text-neutral-500 mt-1",
                                            children: "Exemplo: 1234567-89.2023.5.01.0001, 9876543-21.2023.5.01.0002"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                            className: "block text-sm font-medium text-neutral-700 mb-2",
                                            children: "Tipo de Atualiza\xe7\xe3o *"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("select", {
                                            value: batchUpdateData.tipo,
                                            onChange: (e)=>setBatchUpdateData({
                                                    ...batchUpdateData,
                                                    tipo: e.target.value
                                                }),
                                            className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                            required: true,
                                            children: [
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                    value: "",
                                                    children: "Selecione o tipo"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                    value: "status",
                                                    children: "Status"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                    value: "fase",
                                                    children: "Fase Processual"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                    value: "observacao",
                                                    children: "Observa\xe7\xe3o"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                    value: "documento",
                                                    children: "Documento"
                                                }),
                                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("option", {
                                                    value: "audiencia",
                                                    children: "Audi\xeancia"
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("label", {
                                            className: "block text-sm font-medium text-neutral-700 mb-2",
                                            children: "Descri\xe7\xe3o *"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("textarea", {
                                            value: batchUpdateData.descricao,
                                            onChange: (e)=>setBatchUpdateData({
                                                    ...batchUpdateData,
                                                    descricao: e.target.value
                                                }),
                                            className: "w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                                            placeholder: "Descreva a atualiza\xe7\xe3o que ser\xe1 aplicada",
                                            rows: 3,
                                            required: true
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    className: "flex justify-end space-x-3 mt-6",
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                            type: "button",
                                            onClick: ()=>setShowBatchUpdateForm(false),
                                            className: "px-4 py-2 text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors",
                                            children: "Cancelar"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                            type: "submit",
                                            className: "px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors",
                                            children: "Aplicar Atualiza\xe7\xe3o"
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                })
            })
        ]
    });
};
var $81cb854e5ed7e7a3$export$2e2bcd8739ae039 = $81cb854e5ed7e7a3$var$AdminArea;





const $0f6907b16afdf610$var$ContentArea = ()=>{
    const [posts, setPosts] = (0, $kmRPR$react.useState)([]);
    const [filteredPosts, setFilteredPosts] = (0, $kmRPR$react.useState)([]);
    const [advertisements, setAdvertisements] = (0, $kmRPR$react.useState)([]);
    const [selectedCategory, setSelectedCategory] = (0, $kmRPR$react.useState)('all');
    const [searchTerm, setSearchTerm] = (0, $kmRPR$react.useState)('');
    const [showViewModal, setShowViewModal] = (0, $kmRPR$react.useState)(false);
    const [viewingPost, setViewingPost] = (0, $kmRPR$react.useState)(null);
    const [isLoading, setIsLoading] = (0, $kmRPR$react.useState)(false);
    // Simular dados iniciais
    (0, $kmRPR$react.useEffect)(()=>{
        const mockPosts = [
            {
                id: '1',
                title: "Direitos do Consumidor: O que voc\xea precisa saber",
                content: "O C\xf3digo de Defesa do Consumidor (CDC) \xe9 uma das principais legisla\xe7\xf5es que protegem os direitos dos consumidores no Brasil. Criado em 1990, o CDC estabelece normas de prote\xe7\xe3o e defesa do consumidor, de ordem p\xfablica e interesse social. Entre os principais direitos garantidos est\xe3o: o direito \xe0 informa\xe7\xe3o clara e adequada sobre produtos e servi\xe7os, o direito de escolha, o direito \xe0 seguran\xe7a, o direito de ser ouvido pelos \xf3rg\xe3os p\xfablicos, o direito \xe0 repara\xe7\xe3o de danos e o direito \xe0 educa\xe7\xe3o para o consumo. \xc9 importante conhecer esses direitos para poder exerc\xea-los quando necess\xe1rio.",
                excerpt: "Conhe\xe7a seus direitos como consumidor e saiba como se proteger no mercado.",
                category: 'juridico',
                status: 'published',
                publishDate: '2024-01-15',
                tags: [
                    'Direito do Consumidor',
                    'CDC',
                    "Prote\xe7\xe3o"
                ],
                imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjE1MCIgeT0iNzUiIHdpZHRoPSIxMDAiIGhlaWdodD0iNTAiIGZpbGw9IiNEMUQ1REIiLz4KPHR5cGUgeD0iMjAwIiB5PSIxMDUiIGZpbGw9IiM2QjczODAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SW1hZ2VtPC90ZXh0Pgo8L3N2Zz4K',
                views: 1250,
                likes: 89,
                comments: 23,
                shares: 45,
                author: 'Dra. Gabriela Santos',
                featured: true
            },
            {
                id: '2',
                title: "Mudan\xe7as na CLT: O que mudou em 2024",
                content: "A Consolida\xe7\xe3o das Leis do Trabalho (CLT) passou por importantes atualiza\xe7\xf5es em 2024. Entre as principais mudan\xe7as est\xe3o: novas regras para o trabalho remoto, altera\xe7\xf5es nos contratos de trabalho intermitente, modifica\xe7\xf5es nas normas de seguran\xe7a do trabalho e atualiza\xe7\xf5es nas regras de f\xe9rias e licen\xe7as. \xc9 fundamental que tanto empregadores quanto empregados estejam cientes dessas mudan\xe7as para garantir o cumprimento da legisla\xe7\xe3o trabalhista.",
                excerpt: "Descubra as principais altera\xe7\xf5es na legisla\xe7\xe3o trabalhista de 2024.",
                category: 'juridico',
                status: 'published',
                publishDate: '2024-01-10',
                tags: [
                    'CLT',
                    'Direito Trabalhista',
                    "Legisla\xe7\xe3o"
                ],
                views: 980,
                likes: 67,
                comments: 18,
                shares: 32,
                author: 'Dr. Carlos Mendes',
                featured: false
            },
            {
                id: '3',
                title: 'Como escolher o melhor advogado para seu caso',
                content: "Escolher o advogado certo pode fazer toda a diferen\xe7a no resultado do seu processo. Aqui est\xe3o algumas dicas importantes: verifique a especializa\xe7\xe3o do profissional na \xe1rea do seu caso, consulte a situa\xe7\xe3o junto \xe0 OAB, pe\xe7a refer\xeancias de outros clientes, avalie a experi\xeancia e hist\xf3rico de sucesso, considere a localiza\xe7\xe3o do escrit\xf3rio, discuta honor\xe1rios e formas de pagamento, e observe a comunica\xe7\xe3o e disponibilidade do advogado.",
                excerpt: "Dicas essenciais para encontrar o advogado ideal para suas necessidades jur\xeddicas.",
                category: 'dicas',
                status: 'published',
                publishDate: '2024-01-08',
                tags: [
                    'Advocacia',
                    'Dicas',
                    "Orienta\xe7\xe3o"
                ],
                views: 756,
                likes: 45,
                comments: 12,
                shares: 28,
                author: 'Dra. Gabriela Santos',
                featured: false
            }
        ];
        const mockAds = [
            {
                id: '1',
                title: "Consultoria Jur\xeddica Especializada",
                imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDMwMCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjEwMCIgeT0iNTAiIHdpZHRoPSIxMDAiIGhlaWdodD0iNTAiIGZpbGw9IiNEMUQ1REIiLz4KPHR5cGUgeD0iMTUwIiB5PSI4MCIgZmlsbD0iIzZCNzM4MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BbnVuY2lvPC90ZXh0Pgo8L3N2Zz4K',
                linkUrl: '#',
                position: 'sidebar',
                active: true
            }
        ];
        setPosts(mockPosts);
        setFilteredPosts(mockPosts);
        setAdvertisements(mockAds);
    }, []);
    // Filtros e busca
    (0, $kmRPR$react.useEffect)(()=>{
        let filtered = posts;
        // Filtrar por categoria
        if (selectedCategory !== 'all') filtered = filtered.filter((post)=>post.category === selectedCategory);
        // Filtrar por termo de busca
        if (searchTerm) filtered = filtered.filter((post)=>post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.content.toLowerCase().includes(searchTerm.toLowerCase()) || post.tags.some((tag)=>tag.toLowerCase().includes(searchTerm.toLowerCase())));
        setFilteredPosts(filtered);
    }, [
        posts,
        selectedCategory,
        searchTerm
    ]);
    const handleViewPost = (post)=>{
        // Incrementar visualizações
        setPosts(posts.map((p)=>p.id === post.id ? {
                ...p,
                views: p.views + 1
            } : p));
        setViewingPost(post);
        setShowViewModal(true);
    };
    const handleLikePost = (postId)=>{
        setPosts(posts.map((post)=>post.id === postId ? {
                ...post,
                likes: post.likes + 1
            } : post));
    };
    const getCategoryColor = (category)=>{
        const colors = {
            juridico: 'bg-blue-100 text-blue-800',
            noticias: 'bg-green-100 text-green-800',
            dicas: 'bg-yellow-100 text-yellow-800',
            artigos: 'bg-purple-100 text-purple-800'
        };
        return colors[category] || 'bg-gray-100 text-gray-800';
    };
    const getCategoryName = (category)=>{
        const names = {
            juridico: "Jur\xeddico",
            noticias: "Not\xedcias",
            dicas: 'Dicas',
            artigos: 'Artigos'
        };
        return names[category] || category;
    };
    const formatDate = (dateString)=>{
        return new Date(dateString).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
        className: "min-h-screen bg-gray-50 pt-20",
        children: [
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "bg-white rounded-lg shadow-sm p-6 mb-8",
                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                            className: "flex flex-col md:flex-row md:items-center md:justify-between",
                            children: [
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                    children: [
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h1", {
                                            className: "text-3xl font-bold text-gray-900 mb-2",
                                            children: "\xc1rea de Conte\xfados"
                                        }),
                                        /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                            className: "text-gray-600",
                                            children: "Explore nossos artigos, not\xedcias e dicas jur\xeddicas"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                    className: "mt-4 md:mt-0 flex items-center gap-4",
                                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaSearch), {
                                                className: "text-gray-400"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("input", {
                                                type: "text",
                                                placeholder: "Buscar conte\xfados...",
                                                value: searchTerm,
                                                onChange: (e)=>setSearchTerm(e.target.value),
                                                className: "px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                            })
                                        ]
                                    })
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "bg-white rounded-lg shadow-sm mb-8",
                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                            className: "border-b border-gray-200",
                            children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("nav", {
                                className: "flex space-x-8 px-6",
                                children: [
                                    {
                                        key: 'all',
                                        label: 'Todos',
                                        icon: (0, $kmRPR$reacticonsfa.FaFilter)
                                    },
                                    {
                                        key: 'juridico',
                                        label: "Jur\xeddico",
                                        icon: (0, $kmRPR$reacticonsfa.FaUser)
                                    },
                                    {
                                        key: 'noticias',
                                        label: "Not\xedcias",
                                        icon: (0, $kmRPR$reacticonsfa.FaComment)
                                    },
                                    {
                                        key: 'dicas',
                                        label: 'Dicas',
                                        icon: (0, $kmRPR$reacticonsfa.FaTags)
                                    },
                                    {
                                        key: 'artigos',
                                        label: 'Artigos',
                                        icon: (0, $kmRPR$reacticonsfa.FaBlog)
                                    }
                                ].map((tab)=>{
                                    const Icon = tab.icon;
                                    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("button", {
                                        onClick: ()=>setSelectedCategory(tab.key),
                                        className: `py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${selectedCategory === tab.key ? 'border-pink-500 text-pink-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`,
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)(Icon, {}),
                                            " ",
                                            tab.label
                                        ]
                                    }, tab.key);
                                })
                            })
                        })
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                        children: filteredPosts.map((post)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow",
                                children: [
                                    post.imageUrl && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: "h-48 bg-gray-200 flex items-center justify-center",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("img", {
                                            src: post.imageUrl,
                                            alt: post.title,
                                            className: "w-full h-full object-cover"
                                        })
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "p-6",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "flex items-center justify-between mb-3",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: `px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`,
                                                        children: getCategoryName(post.category)
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                        className: "flex items-center gap-2 text-xs text-gray-500",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                className: "flex items-center gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEye), {}),
                                                                    " ",
                                                                    post.views
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                className: "flex items-center gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaHeart), {}),
                                                                    " ",
                                                                    post.likes
                                                                ]
                                                            })
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                                className: "font-semibold text-gray-900 mb-2 line-clamp-2",
                                                children: post.title
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                className: "text-gray-600 text-sm mb-4 line-clamp-3",
                                                children: post.excerpt
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaCalendar), {
                                                        className: "text-gray-400 text-xs"
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: "text-xs text-gray-500",
                                                        children: formatDate(post.publishDate)
                                                    })
                                                ]
                                            }),
                                            post.tags.length > 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "flex flex-wrap gap-1 mb-4",
                                                children: post.tags.slice(0, 3).map((tag)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                        className: "bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTag), {
                                                                className: "text-xs"
                                                            }),
                                                            " ",
                                                            tag
                                                        ]
                                                    }, tag))
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                        className: "flex gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                onClick: ()=>handleViewPost(post),
                                                                className: "text-gray-600 hover:text-pink-600 p-2 rounded transition-colors",
                                                                title: "Visualizar",
                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEye), {})
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                                                onClick: ()=>handleLikePost(post.id),
                                                                className: "text-gray-600 hover:text-red-600 p-2 rounded transition-colors",
                                                                title: "Curtir",
                                                                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaHeart), {})
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                        className: "flex items-center gap-2 text-xs text-gray-500",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                className: "flex items-center gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaComment), {}),
                                                                    " ",
                                                                    post.comments
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                                className: "flex items-center gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaShare), {}),
                                                                    " ",
                                                                    post.shares
                                                                ]
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }, post.id))
                    }),
                    filteredPosts.length === 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "col-span-full text-center py-12",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaBlog), {
                                className: "mx-auto text-gray-400 text-6xl mb-4"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h3", {
                                className: "text-lg font-medium text-gray-900 mb-2",
                                children: "Nenhum conte\xfado encontrado"
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                className: "text-gray-600",
                                children: "Tente ajustar os filtros ou termo de busca."
                            })
                        ]
                    })
                ]
            }),
            showViewModal && viewingPost && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50",
                children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                    className: "bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                        className: "p-6",
                        children: [
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "flex items-center justify-between mb-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h2", {
                                        className: "text-2xl font-bold text-gray-900",
                                        children: viewingPost.title
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("button", {
                                        onClick: ()=>setShowViewModal(false),
                                        className: "text-gray-400 hover:text-gray-600",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTimes), {})
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "flex items-center justify-between p-4 bg-gray-50 rounded-lg",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "flex items-center gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                        className: `px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(viewingPost.category)}`,
                                                        children: getCategoryName(viewingPost.category)
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                        className: "flex items-center gap-2 text-sm text-gray-500",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaCalendar), {}),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                children: formatDate(viewingPost.publishDate)
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                        className: "flex items-center gap-2 text-sm text-gray-500",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaUser), {}),
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("span", {
                                                                children: viewingPost.author
                                                            })
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                                className: "flex items-center gap-4 text-sm text-gray-500",
                                                children: [
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaEye), {}),
                                                            " ",
                                                            viewingPost.views
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaHeart), {}),
                                                            " ",
                                                            viewingPost.likes
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaComment), {}),
                                                            " ",
                                                            viewingPost.comments
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaShare), {}),
                                                            " ",
                                                            viewingPost.shares
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    viewingPost.imageUrl && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                        className: "rounded-lg overflow-hidden",
                                        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("img", {
                                            src: viewingPost.imageUrl,
                                            alt: viewingPost.title,
                                            className: "w-full h-64 object-cover"
                                        })
                                    }),
                                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        className: "prose max-w-none",
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("p", {
                                                className: "text-gray-600 text-lg mb-4",
                                                children: viewingPost.excerpt
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "text-gray-800 whitespace-pre-wrap",
                                                children: viewingPost.content
                                            })
                                        ]
                                    }),
                                    viewingPost.tags.length > 0 && /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("h4", {
                                                className: "text-sm font-medium text-gray-700 mb-2",
                                                children: "Tags:"
                                            }),
                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)("div", {
                                                className: "flex flex-wrap gap-2",
                                                children: viewingPost.tags.map((tag)=>/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("span", {
                                                        className: "bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reacticonsfa.FaTag), {
                                                                className: "text-xs"
                                                            }),
                                                            " ",
                                                            tag
                                                        ]
                                                    }, tag))
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                })
            })
        ]
    });
};
var $0f6907b16afdf610$export$2e2bcd8739ae039 = $0f6907b16afdf610$var$ContentArea;


function $01e6b6346b49dc39$var$App() {
    return /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)("div", {
        className: "min-h-screen bg-white",
        children: [
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $11b081a7575bcc9d$export$2e2bcd8739ae039), {}),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsxs)((0, $kmRPR$reactrouterdom.Routes), {
                children: [
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Route), {
                        path: "/",
                        element: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $dfcf8d9102c0c5ae$export$2e2bcd8739ae039), {})
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Route), {
                        path: "/servicos",
                        element: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $d700ed84941ad7ba$export$2e2bcd8739ae039), {})
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Route), {
                        path: "/sobre",
                        element: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $3b079115884f1993$export$2e2bcd8739ae039), {})
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Route), {
                        path: "/contato",
                        element: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $8d503844a62c48d5$export$2e2bcd8739ae039), {})
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Route), {
                        path: "/privacidade",
                        element: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $d8982a02c359581e$export$2e2bcd8739ae039), {})
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Route), {
                        path: "/termos",
                        element: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $9244d8f60af44ba8$export$2e2bcd8739ae039), {})
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Route), {
                        path: "/area-cliente",
                        element: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $9af4cadc91c8ef9b$export$2e2bcd8739ae039), {})
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Route), {
                        path: "/admin",
                        element: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $81cb854e5ed7e7a3$export$2e2bcd8739ae039), {})
                    }),
                    /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.Route), {
                        path: "/conteudos",
                        element: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $0f6907b16afdf610$export$2e2bcd8739ae039), {})
                    })
                ]
            }),
            /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $473dc642e51598fe$export$2e2bcd8739ae039), {})
        ]
    });
}
var $01e6b6346b49dc39$export$2e2bcd8739ae039 = $01e6b6346b49dc39$var$App;



// Força deploy Cloudflare Pages - API atualizada para Workers
const $99335b475a90fa02$var$rootElement = document.getElementById('root');
if ($99335b475a90fa02$var$rootElement) (0, ($parcel$interopDefault($kmRPR$reactdomclient))).createRoot($99335b475a90fa02$var$rootElement).render(/*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, ($parcel$interopDefault($kmRPR$react))).StrictMode, {
    children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $kmRPR$reactrouterdom.HashRouter), {
        future: {
            v7_startTransition: true,
            v7_relativeSplatPath: true
        },
        children: /*#__PURE__*/ (0, $kmRPR$reactjsxruntime.jsx)((0, $01e6b6346b49dc39$export$2e2bcd8739ae039), {})
    })
}));


//# sourceMappingURL=index.js.map

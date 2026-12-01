# Disney Dex

Proyecto 2 – ReactJS. Buscador de personajes Disney con la API pública [disneyapi.dev](https://disneyapi.dev/docs/).

## Configurar el formulario
1. Crea una cuenta gratis en [formspree.io](https://formspree.io) y un formulario nuevo.
2. Copia `.env.example` a `.env` y pon tu URL en `VITE_FORM_ENDPOINT`.
3. Reinicia `npm run dev`. En Formspree, confirma tu email la primera vez.

## Arrancar
```bash
npm install
npm run dev
```

## Cómo cumple los requisitos
| Requisito | Dónde |
|---|---|
| Full responsive | `styles/index.css` (grid auto-fill, menú móvil, media queries) |
| 3+ páginas con react-router-dom | `App.jsx`: Home, CharacterDetail, Favorites, Contact, NotFound |
| 3+ estados | `Home` (input, page), `Layout` (menuOpen), `Contact` (sent, serverError), `useFetch` |
| useEffect para peticiones | `hooks/useFetch.js` |
| API | disneyapi.dev (`services/api.js`): listado, filtro por nombre, paginación y detalle |
| Formulario | `pages/Contact.jsx` con react-hook-form, enviado a Formspree |
| Componentes reutilizables | `CharacterCard`, `CharacterGrid`, `SearchInput`, `Pagination`, `InfoList`, `Status` |
| Sin re-renders innecesarios | `React.memo`, `useCallback`, `useMemo`, props estables |
| Custom hook | `useFetch`, `useDebounce`, `useLocalStorage`, `useFavorites` |
| useContext | `context/FavoritesContext.jsx` |

## Estructura
```
src/
├── components/   UI reutilizable
├── context/      estado global (favoritos)
├── hooks/        lógica reutilizable
├── pages/        una por ruta
├── services/     URLs de la API
└── styles/       CSS
```

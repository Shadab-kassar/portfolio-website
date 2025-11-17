import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
  theme:{
    extend:{
      keyframes:{
        blob:{

        },
      },
      animation:{
        blob:'blob 10s infinite',
      },
      // backgroundImage:{
      //   'skills-gradient':'linear-gradient(38.73deg, rgba(204,0,187,0.15) 0% rgba(201,32,184,0) 50%), linear-gradient(141.27deg rgba(0,70,209,0)50%, rgba(0,70,290,0.15) 100%)'
      // }
      backgroundImage: {
        "skills-gradient": `linear-gradient(38.73deg, rgba(204,0,187,0.15) 0%, rgba(201,32,184,0) 50%), 
                             linear-gradient(141.27deg, rgba(0,70,209,0) 50%, rgba(0,70,209,0.15) 100%)`,
      },
    }
  }
})

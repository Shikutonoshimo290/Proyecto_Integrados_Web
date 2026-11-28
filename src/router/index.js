import { createRouter, createWebHistory } from 'vue-router'
import { useAuth, RUTA_INICIO } from '../composables/useAuth'
import LoginView from '../views/LoginView.vue'
import PanelLayout from '../layouts/PanelLayout.vue'
const vistas=import.meta.glob('../views/{admin,docente,estudiante,shared}/**/*.vue')
const vista=(nombre)=>vistas[`../views/${nombre}.vue`]
const panel=(rol,hijos)=>({path:`/${rol}`,component:PanelLayout,props:{rol},meta:{rol},children:hijos})
const router=createRouter({history:createWebHistory(import.meta.env.BASE_URL),routes:[
 {path:'/login',component:LoginView},
 panel('admin',[{path:'',component:vista('admin/DashboardView')},{path:'usuarios',component:vista('admin/UsuariosView')},{path:'laboratorios',component:vista('admin/LaboratoriosView')},{path:'equipos',component:vista('admin/EquiposView')},{path:'horarios',component:vista('admin/HorariosView')},{path:'calendario',component:vista('shared/CalendarioView')},{path:'reservas',component:vista('admin/ReservasView')},{path:'incidencias',component:vista('admin/IncidenciasView')},{path:'reportes',component:vista('admin/ReportesView')},{path:'notificaciones',component:vista('shared/NotificacionesView')}]),
 panel('docente',[{path:'',component:vista('docente/DashboardView')},{path:'solicitar',component:vista('docente/SolicitarLaboratorioView')},{path:'mis-reservas',component:vista('shared/MisReservasView')},{path:'calendario',component:vista('shared/CalendarioView')},{path:'incidencias',component:vista('shared/ReportarIncidenciaView')},{path:'notificaciones',component:vista('shared/NotificacionesView')}]),
 panel('estudiante',[{path:'',component:vista('estudiante/DashboardView')},{path:'reservar',component:vista('estudiante/ReservarEquipoView')},{path:'mis-reservas',component:vista('shared/MisReservasView')},{path:'calendario',component:vista('shared/CalendarioView')},{path:'incidencias',component:vista('shared/ReportarIncidenciaView')},{path:'notificaciones',component:vista('shared/NotificacionesView')}]),
 {path:'/:pathMatch(.*)*',redirect:'/login'},
]})
router.beforeEach((to)=>{const {usuario}=useAuth();const rolRequerido=to.matched.find(r=>r.meta.rol)?.meta.rol;if(rolRequerido){if(!usuario.value)return '/login';if(usuario.value.rol!==rolRequerido)return RUTA_INICIO[usuario.value.rol]}if(to.path==='/login'&&usuario.value)return RUTA_INICIO[usuario.value.rol]})
export default router


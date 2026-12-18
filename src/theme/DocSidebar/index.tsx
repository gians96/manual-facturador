import React, {type ReactNode} from 'react';
import DocSidebar from '@theme-original/DocSidebar';
import type DocSidebarType from '@theme/DocSidebar';
import type {WrapperProps} from '@docusaurus/types';
import { 
  Boxes, 
  Smartphone, 
  DownloadCloud, 
  Users, 
  BookOpen, 
  Code, 
  Star, 
  Package, 
  Folder, 
  Settings, 
  Terminal, 
  PenTool, 
  Plug, 
  Database,
  Utensils,
  Coffee,
  ClipboardPen,
  UserRoundPlus,
  LayoutDashboard,
  Sparkles,
  MonitorDown,
  LayoutGrid ,
  ShoppingCart,
  KeyRound ,
  Route  ,
  SquaresExclude,
  CreditCard,
  BadgeDollarSign,
  Building,
  BedDouble,
  Tags,
  ConciergeBell,
  UtensilsCrossed ,
  MessageCircleQuestion,
  CircleX,
  Newspaper,
  Monitor,
  ShieldCheck,
  Server,
  RotateCw 
} from 'lucide-react';

function getIconForItem(item) {
  if (item.label && typeof item.label === 'string') {
    // Existing icons
    if (item.label.includes('Modulos')) return <Boxes size={18} />;
    if (item.label.includes('App Android')) return <Smartphone size={18} />;
    if (item.label.includes('Actualizaciones')) return <DownloadCloud size={18} />;
    if (item.label.includes('Guias adicionales')) return <BookOpen size={18} />;
    if (item.label.includes('Devs')) return <Code size={18} />;
    
    // New icons for remaining sections
    if (item.label.includes('Mozo v4')) return <Utensils size={18} />;
    if (item.label.includes('Multi Empresa')) return <Users  size={18} />; 
    if (item.label.includes('Dashboard')) return <LayoutDashboard  size={18} />;
    if (item.label.includes('Introducción')) return <Sparkles  size={18} />;
    if (item.label.includes('VendeYa')) return <ShoppingCart  size={18} />;

    if (item.label.includes('Preguntas Comunes')) return <MessageCircleQuestion size={18} />;

    // Errores Sunat 

    if (item.label.includes('Errores Sunat')) return <CircleX size={18} />;

    // Apartados Loble y Pagos y planes
    if (item.label === 'Primeros pasos') return <Sparkles size={18} />;
    if (item.label === 'Caja') return <BadgeDollarSign size={18} />;
    if (item.label === 'Vender') return <ShoppingCart size={18} />;
    if (item.label.includes('Sin internet')) return <RotateCw size={18} />;
    if (item.label === 'Tipos de negocio') return <Building size={18} />;
    if (item.label === 'Impresión') return <Monitor size={18} />;
    if (item.label === 'Mi plan y pagos') return <KeyRound size={18} />;
    if (item.label === 'Empezar') return <UserRoundPlus size={18} />;
    if (item.label === 'Cómo pagar') return <CreditCard size={18} />;
    if (item.label.includes('Tu cuenta')) return <ClipboardPen size={18} />;
    if (item.label === 'Planes') return <Tags size={18} />;
    // Apartado Loble
    if (item.label === 'Caja principal del local') return <Monitor size={18} />;
    if (item.label === 'Mesas y pedidos') return <UtensilsCrossed size={18} />;


  }
  return null;
}

function modifyItems(items) {
  if (!items) return items;
  
  return items.map(item => {
    const newItem = {...item};
    
    if (newItem.items) {
      newItem.items = modifyItems(newItem.items);
    }
    
    if (newItem.label && typeof newItem.label === 'string') {
      const icon = getIconForItem(newItem);
      if (icon) {
        newItem.label = (
          <div className="sidebar-item-with-icon">
            <span className="sidebar-icon">{icon}</span>
            <span>{newItem.label}</span>
          </div>
        );
      }
    }
    
    return newItem;
  });
}

function DocSidebarWrapper(props: WrapperProps<typeof DocSidebarType>): JSX.Element {
  const newProps = {...props};
  if (newProps.sidebar) {
    newProps.sidebar = modifyItems(newProps.sidebar);
  }
  
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .sidebar-item-with-icon {
        display: flex !important;
        align-items: center;
        gap: 10px;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return <DocSidebar {...newProps} />;
}

export default DocSidebarWrapper;
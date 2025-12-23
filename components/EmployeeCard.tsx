
import React from 'react';
import { IEmployee } from '../types';
import { Phone, Mail, MapPin, ChevronRight, Star } from 'lucide-react';

interface EmployeeCardProps {
  employee: IEmployee;
  index?: number;
}

const EmployeeCard: React.FC<EmployeeCardProps> = ({ employee, index = 0 }) => {
  const avatarUrl = employee.fotoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.nome)}&background=030A8C&color=F2E205&size=200&bold=true`;
  const animationDelay = `${index * 30}ms`;

  return (
    <div 
      className="group relative bg-white rounded-[2.5rem] border border-transparent hover:border-[#F2E205] shadow-lg hover:shadow-[0_25px_60px_rgba(242,226,5,0.15)] transition-all duration-500 p-7 animate-fade-in overflow-hidden"
      style={{ animationDelay }}
    >
      {/* Accent Background */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-56 h-56 bg-[#F2E205]/5 rounded-full blur-3xl group-hover:bg-[#F2E205]/15 transition-colors"></div>

      <div className="grid grid-cols-1 xl:grid-cols-[120px_1.5fr_0.8fr_2fr_0.8fr_2fr_1.2fr] gap-8 items-center relative z-10">
        
        {/* Profile with Orbital Ring */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-2 rounded-full border-2 border-dashed border-[#F2E205]/30 group-hover:border-[#F2E205] animate-spin-slow transition-colors" style={{ animationDuration: '10s' }}></div>
            <div className="w-24 h-24 rounded-full p-1.5 bg-white relative shadow-2xl">
              <img 
                src={avatarUrl} 
                alt={employee.nome} 
                className="w-full h-full object-cover rounded-full bg-[#030A8C]"
              />
            </div>
          </div>
        </div>

        {/* Name & Identity */}
        <div className="text-center xl:text-left">
          <h3 className="text-2xl font-black text-[#030A8C] group-hover:text-[#F2E205] transition-colors leading-tight">
            {employee.nome}
          </h3>
          <div className="xl:hidden mt-3 inline-flex items-center gap-2 px-5 py-1.5 bg-[#030A8C] text-[#F2E205] text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">
            <Star className="w-3 h-3 fill-current" />
            {employee.cargo}
          </div>
        </div>

        {/* Unit Badge */}
        <div className="flex justify-center">
           <span className="px-5 py-2 rounded-2xl text-xs font-black bg-[#1B3059] text-white border border-white/10 shadow-inner transition-transform group-hover:scale-110 group-hover:bg-[#030A8C]">
             {employee.Unidade}
           </span>
        </div>

        {/* Location Section */}
        <div className="text-center xl:text-left hidden xl:block">
          <div className="flex items-center gap-3 text-slate-500">
             <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-[#F2E205]/10">
                <MapPin className="w-4 h-4 text-[#030A8C]" />
             </div>
             <span className="text-sm font-bold leading-snug text-slate-700">
               {employee.nome_unidade}
             </span>
          </div>
        </div>

        {/* Communications Channel (Phone) */}
        <div className="flex items-center justify-center">
           <div className="flex items-center gap-3 bg-[#f8fafc] px-5 py-2.5 rounded-2xl border border-slate-100 group-hover:bg-[#F2E205] group-hover:text-[#030A8C] group-hover:border-[#F2E205] transition-all duration-300 shadow-sm">
             <Phone className="w-4 h-4" />
             <span className="font-mono font-black text-lg">{employee.ramal || '---'}</span>
           </div>
        </div>

        {/* Digital Contact (Email) */}
        <div className="text-center xl:text-left overflow-hidden">
           <a 
            href={`mailto:${employee.email}`} 
            className="inline-flex items-center gap-4 text-sm text-[#030A8C] hover:text-[#F2E205] font-black transition-colors truncate max-w-full"
          >
            <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-[#030A8C] group-hover:text-[#F2E205] transition-colors shadow-sm">
              <Mail className="w-5 h-5" />
            </div>
            <span className="truncate underline decoration-[#F2E205]/30 decoration-2 underline-offset-4">{employee.email}</span>
          </a>
        </div>

        {/* Official Cargo */}
        <div className="hidden xl:block">
           <div className="relative overflow-hidden bg-white rounded-2xl border-2 border-[#1B3059]/10 px-5 py-4 group-hover:border-[#030A8C]/20 transition-all shadow-sm">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#F2E205]"></div>
              <span className="text-xs font-black text-[#1B3059] uppercase tracking-wider block leading-tight">
                {employee.cargo || 'Membro do Time'}
              </span>
           </div>
        </div>
      </div>
      
      {/* Interaction Icon */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 hidden xl:block">
          <ChevronRight className="w-8 h-8 text-[#F2E205]" />
      </div>
    </div>
  );
};

export default React.memo(EmployeeCard);

import React, { useState } from 'react';
import { ChevronLeft, Mail, Lock, User, ArrowRight, CheckCircle, Eye, EyeOff } from 'lucide-react';

interface LoginViewProps {
  onLogin: (email: string, pass: string) => void;
  onRegister: (name: string, username: string, email: string, pass: string) => void;
}

type AuthMode = 'login' | 'register' | 'recovery';

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onRegister }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleAction = () => {
    if (mode === 'login') {
      if (!email.trim() || !password.trim()) {
        alert("PREENCHA SEU USUÁRIO E SENHA.");
        return;
      }
      onLogin(email.trim(), password.trim());
    } else if (mode === 'register') {
      if (!name.trim() || !username.trim() || !email.trim() || !password.trim()) {
        alert("TODOS OS CAMPOS SÃO OBRIGATÓRIOS.");
        return;
      }
      onRegister(name.trim(), username.trim(), email.trim(), password.trim());
    } else if (mode === 'recovery') {
      if (email.includes('@')) setIsSent(true);
      else alert('INSIRA UM EMAIL VÁLIDO.');
    }
  };

  // Retornando para border-[3px] e ajustando a sombra para ser mais leve como estava antes
  const inputStyle = "w-full px-6 py-5 rounded-none bg-white border-[3px] border-black focus:border-blue-600 focus:bg-gray-50 outline-none transition-all placeholder:text-gray-200 placeholder:font-bold text-sm font-black uppercase tracking-widest mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] focus:shadow-none";
  
  // Cor do rótulo definida como azul para destaque
  const labelStyle = "text-[11px] font-black uppercase tracking-widest ml-1 text-blue-600 mb-2 block";

  const renderRecovery = () => (
    <div className="w-full space-y-6 animate-in fade-in duration-500">
      {!isSent ? (
        <>
          <div className="space-y-2">
            <h2 className="text-3xl font-black uppercase tracking-tighter italic">Recuperar Acesso</h2>
            <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest leading-relaxed">
              ENVIAREMOS UM LINK PARA SEU EMAIL DE CADASTRO.
            </p>
          </div>
          <div className="space-y-4">
            <label className={labelStyle}>Seu Email Cadastrado</label>
            <input 
              type="email" 
              placeholder="EMAIL@EXEMPLO.COM" 
              className={inputStyle}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button 
              onClick={handleAction}
              className="w-full bg-black text-white py-6 rounded-none font-black text-xs uppercase tracking-[0.3em] active:scale-95 transition-all flex items-center justify-center space-x-2 border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)]"
            >
              <span>Enviar Link</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </>
      ) : (
        <div className="text-center py-10 space-y-6">
          <div className="flex justify-center">
            <CheckCircle className="w-20 h-20 text-black" strokeWidth={3} />
          </div>
          <h2 className="text-xl font-black uppercase tracking-widest">Email Enviado!</h2>
          <button 
            onClick={() => { setMode('login'); setIsSent(false); }}
            className="text-black font-black text-xs uppercase tracking-widest underline underline-offset-8 decoration-[3px]"
          >
            Voltar ao Login
          </button>
        </div>
      )}
    </div>
  );

  const renderLogin = () => (
    <div className="w-full space-y-6 animate-in fade-in duration-500">
      <div className="space-y-2">
        <label className={labelStyle}>Acesso / Usuário ou Email</label>
        <input 
          type="text" 
          placeholder="IDENTIFICAÇÃO" 
          className={inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        
        <label className={labelStyle}>Sua Senha Secreta</label>
        <div className="relative">
          <input 
            type={showPassword ? "text" : "password"} 
            placeholder="SENHA" 
            className={inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button 
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-5 top-5 text-black"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        
        <button 
          onClick={() => setMode('recovery')}
          className="w-full text-right text-[11px] text-black font-black uppercase tracking-[0.2em] py-2 mb-4 hover:underline"
        >
          Esqueceu a senha?
        </button>

        <button 
          onClick={handleAction}
          className="w-full bg-black text-white py-6 rounded-none font-black text-xs uppercase tracking-[0.4em] active:scale-95 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)] border-[3px] border-black"
        >
          Entrar no JPVano
        </button>
      </div>
    </div>
  );

  const renderRegister = () => (
    <div className="w-full space-y-4 animate-in fade-in duration-500 overflow-y-auto max-h-[65vh] no-scrollbar px-1 pb-10">
      <div>
        <label className={labelStyle}>Nome Completo</label>
        <input 
          type="text" 
          placeholder="NOME E SOBRENOME" 
          className={inputStyle}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label className={labelStyle}>Username Único</label>
        <input 
          type="text" 
          placeholder="EX: JOAO_PV" 
          className={inputStyle}
          value={username}
          onChange={(e) => setUsername(e.target.value.replace(/\s/g, '').toLowerCase())}
        />
      </div>
      <div>
        <label className={labelStyle}>Email Principal</label>
        <input 
          type="email" 
          placeholder="EMAIL@CONTATO.COM" 
          className={inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label className={labelStyle}>Crie uma Senha</label>
        <input 
          type="password" 
          placeholder="SENHA FORTE" 
          className={inputStyle}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button 
        onClick={handleAction}
        className="w-full bg-black text-white py-7 rounded-none font-black text-xs uppercase tracking-[0.3em] active:scale-95 transition-all mt-4 border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)]"
      >
        Confirmar e Criar Conta
      </button>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-white px-8 relative overflow-hidden">
      {mode !== 'login' && (
        <button 
          onClick={() => { setMode('login'); setIsSent(false); }}
          className="absolute top-10 left-6 p-3 text-black border-[3px] border-black bg-white active:bg-gray-100 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] z-50"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={3} />
        </button>
      )}

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="mb-14 text-center">
          <h1 className="text-8xl font-black text-black tracking-tighter pb-1 uppercase italic select-none">JP</h1>
          <div className="h-[5px] w-20 bg-black mx-auto mb-2"></div>
          <h2 className="text-2xl font-black tracking-[0.2em] text-black uppercase">Vano</h2>
          <p className="text-gray-300 font-black text-[10px] uppercase tracking-[0.6em] mt-5 animate-pulse">Social Engine</p>
        </div>
        
        <div className="w-full max-w-sm">
          {mode === 'login' && renderLogin()}
          {mode === 'register' && renderRegister()}
          {mode === 'recovery' && renderRecovery()}
        </div>
      </div>

      <div className="py-8 border-t-[3px] border-black w-full text-center bg-white">
        {mode === 'login' ? (
          <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold">
            NOVO POR AQUI? <span onClick={() => setMode('register')} className="text-blue-600 font-black cursor-pointer underline underline-offset-4 decoration-[3px] ml-2">CRIAR CONTA</span>
          </p>
        ) : (
          <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold">
            JÁ TEM ACESSO? <span onClick={() => setMode('login')} className="text-blue-600 font-black cursor-pointer underline underline-offset-4 decoration-[3px] ml-2">FAZER LOGIN</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default LoginView;

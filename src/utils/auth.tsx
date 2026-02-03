// 'use client';

// import { useEffect } from 'react';
// import { useRouter } from 'next/navigation';

// type WithAuthOptions = {
//   allowedRoles: string[];
// };

// function withAuth<P extends JSX.IntrinsicAttributes>(
//   WrappedComponent: React.ComponentType<P>,
//   options: WithAuthOptions
// ): React.ComponentType<P> {
//   const { allowedRoles } = options;

//   const ComponentWithAuth: React.FC<P> = (props) => {
//     const router = useRouter();

//     useEffect(() => {
//       const userRole = localStorage.getItem('LoginType');
//       // console.log(userRole);

//       if (!userRole || !allowedRoles.includes(userRole)) {
//         router.push('/error/404'); // Redirect to 404 if not allowed
//       }
//     }, [router, allowedRoles]);

//     return <WrappedComponent {...props} />;
//   };

//   ComponentWithAuth.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

//   return ComponentWithAuth;
// }

// export default withAuth;


'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

type WithAuthOptions = {
  allowedRoles: string[];
};

function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: WithAuthOptions
): React.ComponentType<P> {
  const { allowedRoles } = options;

  const ComponentWithAuth: React.FC<P> = (props) => {
    const router = useRouter();

    useEffect(() => {
      const userRole = localStorage.getItem('LoginType');
      
      if (!userRole || !allowedRoles.includes(userRole)) {
        // router.push('/error/404'); 
        router.push('/signIn/JobSeeker'); 
      }
    }, [router, allowedRoles]);

    return <WrappedComponent {...props} />;
  };

  ComponentWithAuth.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return ComponentWithAuth;
}

export default withAuth;

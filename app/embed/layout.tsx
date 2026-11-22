import React from 'react'
export const dynamic = 'force-dynamic'

const EmbedPageLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="h-screen w-screen overflow-hidden bg-transparent font-sans antialiased text-slate-900 selection:bg-blue-100">
            {children}
        </div>
    )
}

export default EmbedPageLayout
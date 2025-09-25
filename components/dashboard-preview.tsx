export function DashboardPreview() {
  return (
    <div className="w-[calc(100vw-32px)] md:w-[1160px]">
      <div className="relative bg-gradient-to-br from-sky-200/15 via-sky-100/10 to-sky-300/12 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl">
        {/* Glass effect overlay */}
        <div className="absolute inset-0 rounded-2xl"></div>

        {/* Content */}
        <div className="relative z-10 text-center space-y-6">
          <h2 className="text-2xl md:text-4xl font-semibold text-black/90">Redefining Classic Methods of Patient Care with AI-Powered Solutions</h2>
          <p className="text-sm md:text-sm text-black/70 max-w-2xl mx-auto leading">
            Serviots is a leading healthcare Software development company with 2-13 years of experience, specializing in creating innovative software solutions that enhance patient care and streamline healthcare operations. With the help of our expertise in AI and machine learning, we deliver cutting-edge applications that empower healthcare providers to make informed decisions and improve patient outcomes.
          </p>
        </div>
      </div>
    </div>
  )
}

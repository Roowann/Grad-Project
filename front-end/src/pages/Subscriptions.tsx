import { useState } from "react";
import { Check, X, Crown, Sparkles, Zap, Shield, Star } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export function Subscriptions() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Free",
      description: "Perfect for exploring our platform at your own pace.",
      price: {
        monthly: 0,
        yearly: 0,
      },
      icon: Zap,
      features: [
        { text: "Access to first 3 free courses", available: true },
        { text: "Basic dashboard & profile page", available: true },
        { text: "Basic AI career path guide", available: true },
        { text: "Standard Jobs board browsing", available: false },
        { text: "Direct mentorship matching", available: false },
        { text: "Official completion certificates", available: false },
        { text: "Priority chat & email support", available: false },
      ],
      cta: "Current Plan",
      variant: "outline" as const,
      popular: false,
      color: "text-slate-500 bg-slate-100",
    },
    {
      name: "Standard",
      description: "Take your skills to the next level with professional tools.",
      price: {
        monthly: 19,
        yearly: 15,
      },
      icon: Star,
      features: [
        { text: "Access to first 3 free courses", available: true },
        { text: "Basic dashboard & profile page", available: true },
        { text: "Basic AI career path guide", available: true },
        { text: "Standard Jobs board browsing", available: true },
        { text: "Direct mentorship matching (2/mo)", available: true },
        { text: "Official completion certificates", available: true },
        { text: "Priority chat & email support", available: false },
      ],
      cta: "Upgrade to Standard",
      variant: "primary" as const,
      popular: false,
      color: "text-[#11233E] bg-blue-100",
    },
    {
      name: "Premium",
      description: "Ultimate access for comprehensive career transformation.",
      price: {
        monthly: 49,
        yearly: 39,
      },
      icon: Crown,
      features: [
        { text: "Access to ALL courses (inc. Premium)", available: true },
        { text: "Basic dashboard & profile page", available: true },
        { text: "Advanced AI Roadmap & Analysis", available: true },
        { text: "Premium Jobs board & apply helper", available: true },
        { text: "Unlimited direct mentorship requests", available: true },
        { text: "Official completion certificates", available: true },
        { text: "24/7 Priority support & chat", available: true },
      ],
      cta: "Go Premium Now",
      variant: "primary" as const,
      popular: true,
      color: "text-amber-700 bg-amber-100 border-amber-300/30",
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-10">
      <div className="text-center space-y-4">
        <Badge variant="outline" className="border-primary text-primary px-3 py-1 text-xs rounded-full uppercase tracking-wider font-bold">
          Pricing Plans
        </Badge>
        <h2 className="text-4xl font-extrabold tracking-tight text-[#11233E]">
          Simple, Transparent Subscriptions
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-base">
          Unlock your potential. Choose the plan that aligns with your professional learning goals and career trajectory.
        </p>

        {/* Billing Cycle Toggle */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <span className={`text-sm font-medium ${billingCycle === "monthly" ? "text-[#11233E] font-bold" : "text-muted-foreground"}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-slate-300 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            style={{ backgroundColor: billingCycle === "yearly" ? "#D4A34B" : "" }}
          >
            <span
              className="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
              style={{ transform: billingCycle === "yearly" ? "translateX(20px)" : "translateX(0px)" }}
            />
          </button>
          <span className={`text-sm font-medium flex items-center gap-1.5 ${billingCycle === "yearly" ? "text-[#D4A34B] font-bold" : "text-muted-foreground"}`}>
            Yearly
            <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid gap-8 md:grid-cols-3 pt-6 items-stretch">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const price = billingCycle === "monthly" ? plan.price.monthly : plan.price.yearly;

          return (
            <Card
              key={plan.name}
              className={`flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 ${
                plan.popular
                  ? "border-2 border-amber-500 shadow-lg shadow-amber-500/10 md:scale-105 z-10 bg-white"
                  : "border border-border/80 shadow-sm"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-amber-500 text-black text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-bl-xl shadow-sm flex items-center gap-1">
                  <Sparkles className="h-3 w-3 fill-black" /> Recommended
                </div>
              )}

              <CardHeader className="p-6 pb-4">
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-xl ${plan.color} shrink-0`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  {plan.popular && (
                    <Badge variant="outline" className="border-amber-500 text-amber-600 bg-amber-50 text-[10px] font-bold">
                      Most Popular
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-2xl font-bold mt-4 text-[#11233E]">{plan.name}</CardTitle>
                <CardDescription className="text-sm mt-1 min-h-[40px]">{plan.description}</CardDescription>
              </CardHeader>

              <CardContent className="p-6 pt-0 flex-1 flex flex-col justify-between">
                <div>
                  {/* Pricing */}
                  <div className="flex items-baseline text-[#11233E] mb-6">
                    <span className="text-4xl font-extrabold tracking-tight">$</span>
                    <span className="text-5xl font-black tracking-tight">{price}</span>
                    <span className="text-muted-foreground text-sm font-semibold ml-1">
                      /{billingCycle === "monthly" ? "mo" : "mo"}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-border/60 my-5" />

                  {/* Features List */}
                  <ul className="space-y-3.5">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm gap-2.5">
                        {feature.available ? (
                          <div className="bg-green-100 rounded-full p-0.5 shrink-0 mt-0.5">
                            <Check className="h-3.5 w-3.5 text-green-700 stroke-[3px]" />
                          </div>
                        ) : (
                          <div className="bg-slate-100 rounded-full p-0.5 shrink-0 mt-0.5">
                            <X className="h-3.5 w-3.5 text-slate-400 stroke-[3px]" />
                          </div>
                        )}
                        <span className={feature.available ? "text-slate-700 font-medium" : "text-slate-400 line-through"}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button
                  className={`w-full font-bold transition-all ${
                    plan.name === "Free"
                      ? "bg-slate-100 hover:bg-slate-200 text-slate-500 shadow-none border border-slate-200 hover:-translate-y-0 active:scale-100 pointer-events-none"
                      : plan.popular
                      ? "bg-amber-500 hover:bg-amber-600 text-black shadow-lg shadow-amber-500/20"
                      : "bg-[#11233E] hover:bg-[#11233E]/90 text-white shadow-lg shadow-[#11233E]/20"
                  }`}
                  variant={plan.variant}
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Trust Badges */}
      <div className="mt-12 border border-border/60 rounded-2xl bg-white p-6 shadow-sm flex flex-col md:flex-row items-center justify-around gap-6 text-center md:text-left">
        <div className="flex items-center gap-3">
          <Shield className="h-8 w-8 text-primary shrink-0" />
          <div>
            <h4 className="font-bold text-sm text-[#11233E]">Secure Checkout</h4>
            <p className="text-xs text-muted-foreground">SSL Encrypted payment gateway</p>
          </div>
        </div>
        <div className="hidden md:block w-px h-8 bg-slate-200" />
        <div className="flex items-center gap-3">
          <Star className="h-8 w-8 text-amber-500 shrink-0 fill-amber-500/25" />
          <div>
            <h4 className="font-bold text-sm text-[#11233E]">Money Back Guarantee</h4>
            <p className="text-xs text-muted-foreground">Cancel or switch your subscription anytime</p>
          </div>
        </div>
      </div>
    </div>
  );
}

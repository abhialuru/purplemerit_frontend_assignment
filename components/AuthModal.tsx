import {
  ArrowLeft,
  Eye,
  EyeOff,
  LoaderCircle,
  Mail,
  Plus,
  Smartphone,
  UserRound,
  X,
} from "lucide-react";
import { useState } from "react";
import OtpInput from "./OtpInput";
import ProfilePhotoUpload from "./ProfilePhotoUpload";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";

interface AuthModalPropTypes {
  onAuth: () => void;
}

function AuthModal({ onAuth }: AuthModalPropTypes) {
  const [authMode, setAuthMode] = useState<"email" | "mobile">("email");

  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState<null | string>(null);
  const [showOtp, setShowOtp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [passwordVisibility, setPasswordVisibility] = useState(false);

  const [showProfile, setShowProfile] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");

  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);

  const [profileError, setProfileError] = useState(false);

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const isPasswordValid = (password: string) => {
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;

    return passwordRegex.test(password);
  };

  const handleCancelBtn = () => {
    setShowOtp(false);
    setShowPassword(false);
    setOtp(null);
    onAuth();
  };

  const handleGoBack = () => {
    setShowOtp(false);
    setMobile("");
    setOtp(null);
  };

  const handleAuthSuccess = () => {
    setShowOtp(false);
    setShowPassword(false);
    setOtp(null);
    setShowProfile(true);
  };

  const handleSaveProfile = () => {
    if (!profilePhoto) {
      setProfileError(true);
      return;
    }

    setLoading(true);

    setProfileError(false);

    router.push(`/${username}`);

    setLoading(false);

    console.log({
      firstName,
      lastName,
      username,
      profilePhoto,
    });
  };

  const EyeIcon = passwordVisibility ? EyeOff : Eye;

  return (
    <>
      {showProfile ? (
        <>
          <div className="fixed inset-0 z-50 backdrop-blur-[2px] bg-black/10" />

          <section className="fixed inset-0 z-50 flex justify-center items-center py-16 overflow-y-auto hide-scrollbar overscroll-contain">
            <form
              action={handleSaveProfile}
              className="p-12 text-[#353241] flex flex-col justify-center items-center gap-6 max-w-[440px] w-[38%] my-auto border border-[#E2E0E6] rounded-3xl shadow shadow-black/10 bg-white relative"
            >
              <button
                className="absolute top-5 right-5 z-50 cursor-pointer"
                onClick={handleCancelBtn}
              >
                <X className="text-[#18171D] stroke-1" />
              </button>
              <h1 className="text-[28px] font-bold">Complete your profile</h1>
              <p className="text-[#5F5F69] text-sm">
                This is how fans will see your.
              </p>
              <ProfilePhotoUpload
                onImageChange={(file) => {
                  setProfilePhoto(file);
                  setProfileError(false);
                }}
                showError={profileError}
              />
              <div className="w-full flex gap-3 justify-center items-center">
                <div className="w-full flex flex-col gap-2">
                  <p className="font-medium text-sm text-[#5F5F69]">
                    First Name
                  </p>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    className="w-full border border-[#E2E0E6] p-4 rounded-sm outline-none focus:outline-none"
                    required
                    minLength={3}
                  />
                </div>
                <div className="w-full flex flex-col gap-2">
                  <p className="font-medium text-sm text-[#5F5F69]">
                    Last Name
                  </p>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name"
                    className="w-full border border-[#E2E0E6] p-4 rounded-sm outline-none focus:outline-none"
                    required
                    minLength={3}
                  />
                </div>
              </div>
              <div className="w-full flex flex-col gap-2">
                <p className="font-medium text-sm text-[#5F5F69]">Username</p>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  className="w-full border border-[#E2E0E6] p-4 rounded-sm outline-none focus:outline-none"
                  required
                  minLength={3}
                />
              </div>
              <p className="text-[#6C6C77] text-xs">creators.app/{username}</p>
              <button
                type="submit"
                className="flex justify-center items-center py-4 rounded-sm w-full font-medium transition-colors duration-300 disabled:cursor-not-allowed bg-[#18171D] text-white cursor-pointer"
              >
                {loading ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  "Continue"
                )}
              </button>
            </form>
          </section>
        </>
      ) : (
        <>
          <div className="fixed inset-0 z-50 backdrop-blur-[2px] bg-black/10" />

          <section className="fixed inset-0 z-50 flex justify-center items-center py-16 overflow-y-auto hide-scrollbar overscroll-contain">
            <div className="p-12 text-[#353241] flex flex-col justify-center items-center gap-6 w-[38%] my-auto border border-[#E2E0E6] rounded-3xl shadow shadow-black/10 bg-white relative">
              <button
                onClick={handleCancelBtn}
                className="absolute top-5 right-5 cursor-pointer"
              >
                <X className="text-black/40" />
              </button>
              {!showOtp && !showPassword && (
                <>
                  <div className="size-18 rounded-full bg-gray-200" />

                  <div>
                    <h2 className="font-semibold text-xl text-[#353241]">
                      Welcome to Creators.app
                    </h2>
                    <p>Please sign in or sign up below</p>
                  </div>
                </>
              )}

              {authMode === "email" ? (
                <div className="w-full flex flex-col justify-center items-center gap-6">
                  {!showPassword ? (
                    <>
                      <div className="w-full flex justify-between items-center">
                        <p>Email</p>
                        <button
                          onClick={() => setAuthMode("mobile")}
                          className="flex gap-2 items-center cursor-pointer"
                        >
                          <Smartphone className="size-4 text-[#5F5F69]" />
                          <p className="text-[#5F5F69] font-semibold">
                            Use Mobile Number
                          </p>
                        </button>
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();

                          posthog.capture("email_submitted", {
                            email: email.trim(),
                            auth_method: "email",
                          });

                          console.log("PostHog event sent:", email);

                          setShowPassword(true);
                        }}
                        className="flex flex-col justify-center items-center gap-6 w-full"
                      >
                        <input
                          type="email"
                          onChange={(e) => {
                            setEmail(e.target.value);
                            posthog.capture("auth_email_input", {
                              email: email.trim(),
                              auth_method: "email",
                            });
                          }}
                          value={email}
                          className="border border-[#E2E0E6] p-2 rounded-sm w-full outline-none focus:outline-none"
                          placeholder="you@domain.com"
                          required
                        />
                        <button
                          disabled={!email}
                          type="submit"
                          className={`py-2 rounded-sm w-full cursor-pointer font-semibold transition-colors duration-300 disabled:cursor-not-allowed ${email ? "bg-[#18171D] text-white" : "bg-[#E5E5E8] text-[#353241]/50"}`}
                        >
                          Continue with Email
                        </button>
                      </form>
                      <div className="w-full h-px bg-[#E2E0E6]" />
                      <button className="font-semibold p-2 rounded-xl border border-[#E2E0E6] bg-[#FAFAF8] w-full flex justify-center items-center gap-2">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clip-path="url(#clip0_1_1545)">
                            <path
                              d="M10 8.18188V12.0546H15.3818C15.1455 13.3001 14.4363 14.3547 13.3727 15.0637L16.6181 17.5819C18.509 15.8365 19.5999 13.2729 19.5999 10.2274C19.5999 9.51836 19.5363 8.83648 19.4181 8.18199L10 8.18188Z"
                              fill="#4285F4"
                            />
                            <path
                              d="M4.39567 11.9033L3.66371 12.4636L1.07275 14.4818C2.7182 17.7454 6.09068 20 9.99974 20C12.6997 20 14.9633 19.1091 16.6179 17.5818L13.3724 15.0636C12.4815 15.6636 11.3451 16.0273 9.99974 16.0273C7.39976 16.0273 5.19073 14.2728 4.39976 11.9091L4.39567 11.9033Z"
                              fill="#34A853"
                            />
                            <path
                              d="M1.07265 5.51807C0.390868 6.86347 0 8.38167 0 9.99982C0 11.618 0.390868 13.1362 1.07265 14.4816C1.07265 14.4906 4.39998 11.8998 4.39998 11.8998C4.19998 11.2998 4.08177 10.6634 4.08177 9.99972C4.08177 9.336 4.19998 8.69967 4.39998 8.09968L1.07265 5.51807Z"
                              fill="#FBBC05"
                            />
                            <path
                              d="M9.99995 3.98182C11.4727 3.98182 12.7818 4.49089 13.8272 5.47272L16.6908 2.60912C14.9545 0.990971 12.7 0 9.99995 0C6.09089 0 2.7182 2.24545 1.07275 5.51819L4.39998 8.10001C5.19084 5.73635 7.39996 3.98182 9.99995 3.98182Z"
                              fill="#EA4335"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_1_1545">
                              <rect width="20" height="20" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                        <span>Sign In with Google</span>
                      </button>
                      <button className="font-semibold p-2 border border-[#E2E0E6] bg-[#FAFAF8] rounded-xl w-full flex justify-center items-center gap-2">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clip-path="url(#clip0_1_1548)">
                            <path
                              d="M18.1598 15.5863C17.8573 16.2851 17.4993 16.9283 17.0845 17.5196C16.5191 18.3257 16.0562 18.8838 15.6994 19.1936C15.1463 19.7022 14.5537 19.9627 13.9192 19.9775C13.4637 19.9775 12.9143 19.8479 12.2748 19.585C11.6332 19.3232 11.0436 19.1936 10.5045 19.1936C9.93908 19.1936 9.33268 19.3232 8.68406 19.585C8.03445 19.8479 7.51113 19.985 7.11102 19.9985C6.50252 20.0245 5.896 19.7566 5.29058 19.1936C4.90418 18.8566 4.42086 18.2788 3.84187 17.4603C3.22065 16.5863 2.70993 15.5727 2.30982 14.4172C1.88131 13.1691 1.6665 11.9605 1.6665 10.7904C1.6665 9.45008 1.95612 8.29407 2.53623 7.32533C2.99214 6.54721 3.59866 5.9334 4.35778 5.4828C5.11689 5.03219 5.93711 4.80257 6.82041 4.78788C7.30373 4.78788 7.93754 4.93738 8.72517 5.2312C9.51057 5.52601 10.0149 5.67551 10.236 5.67551C10.4013 5.67551 10.9615 5.5007 11.9112 5.15219C12.8094 4.82899 13.5674 4.69517 14.1883 4.74788C15.871 4.88368 17.1351 5.54699 17.9759 6.74202C16.471 7.65384 15.7265 8.93096 15.7414 10.5693C15.7549 11.8454 16.2179 12.9074 17.1277 13.7506C17.5401 14.1419 18.0005 14.4444 18.5129 14.6592C18.4018 14.9814 18.2845 15.29 18.1598 15.5863V15.5863ZM14.3007 0.400358C14.3007 1.40059 13.9352 2.3345 13.2069 3.19892C12.3279 4.22654 11.2647 4.82035 10.1118 4.72665C10.0971 4.60665 10.0886 4.48036 10.0886 4.34765C10.0886 3.38743 10.5066 2.3598 11.2489 1.51958C11.6195 1.09416 12.0909 0.740434 12.6624 0.458257C13.2328 0.18029 13.7723 0.0265683 14.2797 0.000244141C14.2945 0.133959 14.3007 0.267682 14.3007 0.400345V0.400358Z"
                              fill="black"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_1_1548">
                              <rect width="20" height="20" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                        <span>Sign In with Email</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="w-full p-4 bg-[#F1F0EC] rounded-lg flex justify-between items-center mt-6">
                        <p className="text-[#353241]">{email}</p>
                        <button
                          onClick={() => setShowPassword(false)}
                          className="font-semibold text-[#18171D] cursor-pointer"
                        >
                          Edit
                        </button>
                      </div>
                      <div className="w-full flex flex-col gap-1">
                        <p className="font-medium text-lg">
                          Enter your password
                        </p>
                        <p className="text-[#5F5F69]">
                          Welcome back! Enter your password to continue
                        </p>
                      </div>
                      <div className="w-full flex flex-col gap-2">
                        <div className="w-full flex justify-between items-center border border-[#E2E0E6] p-4 rounded-sm">
                          <input
                            type={passwordVisibility ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full outline-none focus:outline-none"
                            placeholder="Enter your password"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setPasswordVisibility((prev) => !prev)
                            }
                            className="cursor-pointer"
                          >
                            <EyeIcon className="text-zinc-900 stroke-1" />
                          </button>
                        </div>

                        {password && !isPasswordValid(password) && (
                          <p className="text-red-500 text-xs">
                            Password must be at least 8 characters and include a
                            letter, number, and symbol.
                          </p>
                        )}

                        <button className="w-full font-semibold text-end cursor-pointer">
                          Forgot password?
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={!isPasswordValid(password)}
                        onClick={handleAuthSuccess}
                        className={`py-2 rounded-sm w-full cursor-pointer font-semibold transition-colors duration-300 disabled:cursor-not-allowed ${
                          isPasswordValid(password)
                            ? "bg-[#18171D] text-white"
                            : "bg-[#E5E5E8] text-[#353241]/50"
                        }`}
                      >
                        Continue
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className="w-full flex flex-col justify-center items-center gap-6">
                  {!showOtp ? (
                    <>
                      <div className="w-full flex justify-between items-center">
                        <p>Mobile Number</p>
                        <button
                          onClick={() => setAuthMode("email")}
                          className="flex gap-2 items-center cursor-pointer"
                        >
                          <Mail className="size-4 text-[#5F5F69]" />
                          <p className="text-[#5F5F69] font-semibold">
                            Use Email
                          </p>
                        </button>
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();

                          posthog.capture("phone_number_submitted", {
                            phone_number: mobile,
                            auth_method: "mobile",
                          });

                          console.log("PostHog event sent:", mobile);

                          setShowOtp(true);
                        }}
                        className="flex flex-col justify-center items-center gap-6 w-full"
                      >
                        <input
                          type="text"
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            setMobile(value.slice(0, 10));
                          }}
                          value={mobile}
                          className="border border-[#E2E0E6] p-2 rounded-sm w-full outline-none focus:outline-none"
                          placeholder="+91 00000 00000"
                          required
                          minLength={10}
                        />
                        <button
                          disabled={!mobile}
                          type="submit"
                          className={`py-2 rounded-sm w-full cursor-pointer font-semibold transition-colors duration-300 disabled:cursor-not-allowed ${mobile ? "bg-[#18171D] text-white" : "bg-[#E5E5E8] text-[#353241]/50"}`}
                        >
                          Send Code
                        </button>
                      </form>
                    </>
                  ) : (
                    <div className="w-full flex flex-col gap-6">
                      <button
                        onClick={handleGoBack}
                        className="cursor-pointer absolute top-5 left-5 z-50"
                      >
                        <ArrowLeft className="text-black/40" />
                      </button>
                      <div className="w-full flex flex-col gap-1 mt-6">
                        <p className="font-medium text-lg">
                          Enter verification code
                        </p>
                        <p className="text-[#5F5F69]">
                          We sent a 6-digit code to {mobile}
                        </p>
                      </div>
                      <OtpInput onComplete={(value) => setOtp(value)} />
                      <p className="text-xs text-[#5F5F69] w-full text-center">
                        Didn't get the code? Resend in 00:30
                      </p>
                      <button
                        type="button"
                        disabled={!otp || otp.length !== 6}
                        onClick={handleAuthSuccess}
                        className={`py-2 rounded-sm w-full cursor-pointer font-semibold transition-colors duration-300 disabled:cursor-not-allowed ${
                          otp?.length === 6
                            ? "bg-[#18171D] text-white"
                            : "bg-[#E5E5E8] text-[#353241]/50"
                        }`}
                      >
                        Verify Code
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </>
  );
}

export default AuthModal;

import { toast } from "@/components/ui/toast";

const useToast = () => {
  const showToast = (type: string, decs: string) => {
    const id = toast.add({
      type: type,
      description: decs,
      actionProps: {
        onClick() {
          toast.close(id);
        },
      },
    });
  };

  return {
    showToast,
  };
};

export default useToast;

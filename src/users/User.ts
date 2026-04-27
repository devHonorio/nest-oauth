import { Features } from '../generated/prisma/enums';

interface UserProps {
  id: string;
  name: string;
  email: string;
  profilePicture: string | null;
  features: Features[];
}

export class User {
  private props: UserProps;

  constructor(props: UserProps) {
    this.props = props;
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get email(): string {
    return this.props.email;
  }

  get profilePicture() {
    return this.props.profilePicture;
  }

  get features() {
    return this.props.features;
  }
}
